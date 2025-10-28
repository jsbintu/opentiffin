import express from 'express';
import { prisma } from '../services/database';
import { asyncHandler } from '../middleware/errorHandler';
import { AuthRequest, optionalAuth } from '../middleware/auth';

const router = express.Router();

// @desc    Get reviews for a menu item
// @route   GET /api/reviews/:menuItemId
// @access  Public
router.get('/:menuItemId', optionalAuth, asyncHandler(async (req: AuthRequest, res) => {
  const { menuItemId } = req.params;
  const { page = 1, limit = 10 } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where: { menuItemId },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            avatar: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit)
    }),
    prisma.review.count({ where: { menuItemId } })
  ]);

  res.json({
    success: true,
    data: {
      reviews,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    }
  });
}));

// @desc    Create review
// @route   POST /api/reviews
// @access  Private
router.post('/', asyncHandler(async (req: AuthRequest, res) => {
  const { menuItemId, rating, title, comment, images } = req.body;

  // Check if user has already reviewed this item
  const existingReview = await prisma.review.findUnique({
    where: {
      userId_menuItemId: {
        userId: req.user!.id,
        menuItemId
      }
    }
  });

  if (existingReview) {
    return res.status(400).json({ error: 'You have already reviewed this item' });
  }

  // Verify menu item exists
  const menuItem = await prisma.menuItem.findUnique({
    where: { id: menuItemId }
  });

  if (!menuItem) {
    return res.status(404).json({ error: 'Menu item not found' });
  }

  const review = await prisma.review.create({
    data: {
      userId: req.user!.id,
      menuItemId,
      rating,
      title,
      comment,
      images: images || []
    },
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          avatar: true
        }
      }
    }
  });

  res.status(201).json({
    success: true,
    data: review
  });
}));

// @desc    Update review
// @route   PUT /api/reviews/:id
// @access  Private
router.put('/:id', asyncHandler(async (req: AuthRequest, res) => {
  const { id } = req.params;
  const { rating, title, comment, images } = req.body;

  const review = await prisma.review.findFirst({
    where: { id, userId: req.user!.id }
  });

  if (!review) {
    return res.status(404).json({ error: 'Review not found' });
  }

  const updatedReview = await prisma.review.update({
    where: { id },
    data: {
      rating,
      title,
      comment,
      images
    },
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          avatar: true
        }
      }
    }
  });

  res.json({
    success: true,
    data: updatedReview
  });
}));

// @desc    Delete review
// @route   DELETE /api/reviews/:id
// @access  Private
router.delete('/:id', asyncHandler(async (req: AuthRequest, res) => {
  const { id } = req.params;

  const review = await prisma.review.findFirst({
    where: { id, userId: req.user!.id }
  });

  if (!review) {
    return res.status(404).json({ error: 'Review not found' });
  }

  await prisma.review.delete({
    where: { id }
  });

  res.json({
    success: true,
    message: 'Review deleted successfully'
  });
}));

export default router;