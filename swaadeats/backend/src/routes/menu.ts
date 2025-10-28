import express from 'express';
import { prisma } from '../services/database';
import { asyncHandler } from '../middleware/errorHandler';
import { optionalAuth, AuthRequest } from '../middleware/auth';

const router = express.Router();

// @desc    Get all categories
// @route   GET /api/menu/categories
// @access  Public
router.get('/categories', asyncHandler(async (req, res) => {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
    include: {
      _count: {
        select: { menuItems: true }
      }
    }
  });

  res.json({
    success: true,
    data: categories
  });
}));

// @desc    Get menu items
// @route   GET /api/menu/items
// @access  Public
router.get('/items', optionalAuth, asyncHandler(async (req: AuthRequest, res) => {
  const {
    category,
    isVegetarian,
    isVegan,
    isGlutenFree,
    spiceLevel,
    minPrice,
    maxPrice,
    search,
    sortBy = 'name',
    sortOrder = 'asc',
    page = 1,
    limit = 20
  } = req.query;

  const skip = (Number(page) - 1) * Number(limit);

  // Build where clause
  const where: any = {
    isAvailable: true
  };

  if (category) {
    where.category = {
      slug: category
    };
  }

  if (isVegetarian === 'true') {
    where.isVegetarian = true;
  }

  if (isVegan === 'true') {
    where.isVegan = true;
  }

  if (isGlutenFree === 'true') {
    where.isGlutenFree = true;
  }

  if (spiceLevel) {
    where.spiceLevel = spiceLevel;
  }

  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = Number(minPrice);
    if (maxPrice) where.price.lte = Number(maxPrice);
  }

  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
      { ingredients: { has: search } }
    ];
  }

  // Build orderBy
  const orderBy: any = {};
  if (sortBy === 'price') {
    orderBy.price = sortOrder;
  } else if (sortBy === 'rating') {
    // TODO: Add average rating calculation
    orderBy.name = 'asc';
  } else {
    orderBy[sortBy as string] = sortOrder;
  }

  const [items, total] = await Promise.all([
    prisma.menuItem.findMany({
      where,
      include: {
        category: {
          select: { name: true, slug: true }
        },
        reviews: {
          select: { rating: true },
          take: 100 // Limit for performance
        },
        _count: {
          select: { reviews: true }
        }
      },
      orderBy,
      skip,
      take: Number(limit)
    }),
    prisma.menuItem.count({ where })
  ]);

  // Calculate average ratings
  const itemsWithRatings = items.map(item => {
    const avgRating = item.reviews.length > 0
      ? item.reviews.reduce((sum, review) => sum + review.rating, 0) / item.reviews.length
      : 0;

    const { reviews, ...itemWithoutReviews } = item;
    return {
      ...itemWithoutReviews,
      avgRating: Math.round(avgRating * 10) / 10,
      reviewCount: item._count.reviews
    };
  });

  res.json({
    success: true,
    data: {
      items: itemsWithRatings,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    }
  });
}));

// @desc    Get single menu item
// @route   GET /api/menu/items/:slug
// @access  Public
router.get('/items/:slug', optionalAuth, asyncHandler(async (req: AuthRequest, res) => {
  const { slug } = req.params;

  const item = await prisma.menuItem.findUnique({
    where: { slug },
    include: {
      category: {
        select: { name: true, slug: true }
      },
      reviews: {
        include: {
          user: {
            select: { firstName: true, lastName: true, avatar: true }
          }
        },
        orderBy: { createdAt: 'desc' },
        take: 10
      },
      _count: {
        select: { reviews: true }
      }
    }
  });

  if (!item) {
    return res.status(404).json({ error: 'Menu item not found' });
  }

  // Calculate average rating
  const avgRating = item.reviews.length > 0
    ? item.reviews.reduce((sum, review) => sum + review.rating, 0) / item.reviews.length
    : 0;

  const itemWithRating = {
    ...item,
    avgRating: Math.round(avgRating * 10) / 10,
    reviewCount: item._count.reviews
  };

  res.json({
    success: true,
    data: itemWithRating
  });
}));

// @desc    Get featured/popular items
// @route   GET /api/menu/featured
// @access  Public
router.get('/featured', asyncHandler(async (req, res) => {
  const items = await prisma.menuItem.findMany({
    where: {
      isAvailable: true,
      tags: {
        has: 'popular'
      }
    },
    include: {
      category: {
        select: { name: true, slug: true }
      },
      reviews: {
        select: { rating: true },
        take: 100
      },
      _count: {
        select: { reviews: true }
      }
    },
    take: 8,
    orderBy: { createdAt: 'desc' }
  });

  // Calculate average ratings
  const itemsWithRatings = items.map(item => {
    const avgRating = item.reviews.length > 0
      ? item.reviews.reduce((sum, review) => sum + review.rating, 0) / item.reviews.length
      : 0;

    const { reviews, ...itemWithoutReviews } = item;
    return {
      ...itemWithoutReviews,
      avgRating: Math.round(avgRating * 10) / 10,
      reviewCount: item._count.reviews
    };
  });

  res.json({
    success: true,
    data: itemsWithRatings
  });
}));

// @desc    Get today's menu
// @route   GET /api/menu/today
// @access  Public
router.get('/today', asyncHandler(async (req, res) => {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();

  const items = await prisma.menuItem.findMany({
    where: {
      isAvailable: true,
      availableDays: {
        has: today
      }
    },
    include: {
      category: {
        select: { name: true, slug: true }
      },
      reviews: {
        select: { rating: true },
        take: 100
      },
      _count: {
        select: { reviews: true }
      }
    },
    orderBy: { category: { sortOrder: 'asc' } }
  });

  // Group by category
  const groupedItems = items.reduce((acc: any, item) => {
    const categoryName = item.category.name;
    if (!acc[categoryName]) {
      acc[categoryName] = [];
    }

    const avgRating = item.reviews.length > 0
      ? item.reviews.reduce((sum, review) => sum + review.rating, 0) / item.reviews.length
      : 0;

    const { reviews, ...itemWithoutReviews } = item;
    acc[categoryName].push({
      ...itemWithoutReviews,
      avgRating: Math.round(avgRating * 10) / 10,
      reviewCount: item._count.reviews
    });

    return acc;
  }, {});

  res.json({
    success: true,
    data: groupedItems
  });
}));

export default router;