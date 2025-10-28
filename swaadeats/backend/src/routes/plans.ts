import express from 'express';
import { prisma } from '../services/database';
import { asyncHandler } from '../middleware/errorHandler';

const router = express.Router();

// @desc    Get all plans
// @route   GET /api/plans
// @access  Public
router.get('/', asyncHandler(async (req, res) => {
  const plans = await prisma.plan.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
    include: {
      menuItems: {
        include: {
          menuItem: {
            select: {
              id: true,
              name: true,
              slug: true,
              images: true,
              isVegetarian: true,
              isVegan: true,
              spiceLevel: true
            }
          }
        }
      }
    }
  });

  res.json({
    success: true,
    data: plans
  });
}));

// @desc    Get single plan
// @route   GET /api/plans/:slug
// @access  Public
router.get('/:slug', asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const plan = await prisma.plan.findUnique({
    where: { slug },
    include: {
      menuItems: {
        include: {
          menuItem: {
            include: {
              category: {
                select: { name: true, slug: true }
              }
            }
          }
        }
      }
    }
  });

  if (!plan) {
    return res.status(404).json({ error: 'Plan not found' });
  }

  res.json({
    success: true,
    data: plan
  });
}));

export default router;