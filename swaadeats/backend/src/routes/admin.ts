import express from 'express';
import { prisma } from '../services/database';
import { asyncHandler } from '../middleware/errorHandler';
import { AuthRequest, requireRole } from '../middleware/auth';

const router = express.Router();

// Apply admin role requirement to all routes
router.use(requireRole(['ADMIN']));

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private (Admin)
router.get('/stats', asyncHandler(async (req: AuthRequest, res) => {
  const [
    totalUsers,
    totalOrders,
    totalRevenue,
    activeSubscriptions,
    todayOrders,
    pendingOrders
  ] = await Promise.all([
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { paymentStatus: 'PAID' }
    }),
    prisma.subscription.count({ where: { status: 'ACTIVE' } }),
    prisma.order.count({
      where: {
        createdAt: {
          gte: new Date(new Date().setHours(0, 0, 0, 0))
        }
      }
    }),
    prisma.order.count({ where: { status: 'PENDING' } })
  ]);

  res.json({
    success: true,
    data: {
      totalUsers,
      totalOrders,
      totalRevenue: totalRevenue._sum.total || 0,
      activeSubscriptions,
      todayOrders,
      pendingOrders
    }
  });
}));

// @desc    Get all orders
// @route   GET /api/admin/orders
// @access  Private (Admin)
router.get('/orders', asyncHandler(async (req: AuthRequest, res) => {
  const { page = 1, limit = 20, status, search } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const where: any = {};
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { orderNumber: { contains: search, mode: 'insensitive' } },
      { user: { email: { contains: search, mode: 'insensitive' } } }
    ];
  }

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        user: {
          select: { firstName: true, lastName: true, email: true }
        },
        items: {
          include: {
            menuItem: { select: { name: true } }
          }
        },
        address: true
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit)
    }),
    prisma.order.count({ where })
  ]);

  res.json({
    success: true,
    data: {
      orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    }
  });
}));

// @desc    Update order status
// @route   PUT /api/admin/orders/:id/status
// @access  Private (Admin)
router.put('/orders/:id/status', asyncHandler(async (req: AuthRequest, res) => {
  const { id } = req.params;
  const { status, message } = req.body;

  const order = await prisma.order.update({
    where: { id },
    data: { status }
  });

  // Add tracking entry
  await prisma.orderTracking.create({
    data: {
      orderId: id,
      status,
      message: message || `Order status updated to ${status}`
    }
  });

  res.json({
    success: true,
    data: order
  });
}));

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
router.get('/users', asyncHandler(async (req: AuthRequest, res) => {
  const { page = 1, limit = 20, search, role } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const where: any = {};
  if (role) where.role = role;
  if (search) {
    where.OR = [
      { email: { contains: search, mode: 'insensitive' } },
      { firstName: { contains: search, mode: 'insensitive' } },
      { lastName: { contains: search, mode: 'insensitive' } }
    ];
  }

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        role: true,
        status: true,
        loyaltyPoints: true,
        createdAt: true,
        _count: {
          select: { orders: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit)
    }),
    prisma.user.count({ where })
  ]);

  res.json({
    success: true,
    data: {
      users,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    }
  });
}));

// @desc    Update user status
// @route   PUT /api/admin/users/:id/status
// @access  Private (Admin)
router.put('/users/:id/status', asyncHandler(async (req: AuthRequest, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const user = await prisma.user.update({
    where: { id },
    data: { status },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      status: true
    }
  });

  res.json({
    success: true,
    data: user
  });
}));

export default router;