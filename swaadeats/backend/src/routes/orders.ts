import express from 'express';
import { prisma } from '../services/database';
import { asyncHandler } from '../middleware/errorHandler';
import { AuthRequest } from '../middleware/auth';

const router = express.Router();

// @desc    Get user orders
// @route   GET /api/orders
// @access  Private
router.get('/', asyncHandler(async (req: AuthRequest, res) => {
  const { page = 1, limit = 10, status } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const where: any = { userId: req.user!.id };
  if (status) {
    where.status = status;
  }

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        items: {
          include: {
            menuItem: {
              select: {
                name: true,
                images: true,
                isVegetarian: true
              }
            }
          }
        },
        address: true,
        tracking: {
          orderBy: { createdAt: 'desc' },
          take: 1
        }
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

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
router.get('/:id', asyncHandler(async (req: AuthRequest, res) => {
  const { id } = req.params;

  const order = await prisma.order.findFirst({
    where: { id, userId: req.user!.id },
    include: {
      items: {
        include: {
          menuItem: true
        }
      },
      address: true,
      tracking: {
        orderBy: { createdAt: 'asc' }
      }
    }
  });

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  res.json({
    success: true,
    data: order
  });
}));

// @desc    Create order
// @route   POST /api/orders
// @access  Private
router.post('/', asyncHandler(async (req: AuthRequest, res) => {
  const { items, addressId, deliveryDate, deliveryTimeSlot, specialInstructions } = req.body;

  // Validate address belongs to user
  const address = await prisma.address.findFirst({
    where: { id: addressId, userId: req.user!.id }
  });

  if (!address) {
    return res.status(400).json({ error: 'Invalid address' });
  }

  // Calculate totals
  let subtotal = 0;
  const orderItems = [];

  for (const item of items) {
    const menuItem = await prisma.menuItem.findUnique({
      where: { id: item.menuItemId }
    });

    if (!menuItem || !menuItem.isAvailable) {
      return res.status(400).json({ error: `Menu item ${item.menuItemId} is not available` });
    }

    const itemTotal = menuItem.price * item.quantity;
    subtotal += itemTotal;

    orderItems.push({
      menuItemId: item.menuItemId,
      quantity: item.quantity,
      price: menuItem.price,
      customizations: item.customizations || null
    });
  }

  const tax = subtotal * 0.13; // 13% HST for Canada
  const deliveryFee = subtotal >= 50 ? 0 : 5.99; // Free delivery over $50
  const total = subtotal + tax + deliveryFee;

  // Create order
  const order = await prisma.order.create({
    data: {
      userId: req.user!.id,
      addressId,
      subtotal,
      tax,
      deliveryFee,
      total,
      deliveryDate: new Date(deliveryDate),
      deliveryTimeSlot,
      specialInstructions,
      items: {
        create: orderItems
      }
    },
    include: {
      items: {
        include: {
          menuItem: true
        }
      },
      address: true
    }
  });

  // Create initial tracking entry
  await prisma.orderTracking.create({
    data: {
      orderId: order.id,
      status: 'PENDING',
      message: 'Order placed successfully'
    }
  });

  res.status(201).json({
    success: true,
    data: order
  });
}));

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
// @access  Private
router.put('/:id/cancel', asyncHandler(async (req: AuthRequest, res) => {
  const { id } = req.params;

  const order = await prisma.order.findFirst({
    where: { id, userId: req.user!.id }
  });

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  if (!['PENDING', 'CONFIRMED'].includes(order.status)) {
    return res.status(400).json({ error: 'Order cannot be cancelled at this stage' });
  }

  const updatedOrder = await prisma.order.update({
    where: { id },
    data: { status: 'CANCELLED' }
  });

  // Add tracking entry
  await prisma.orderTracking.create({
    data: {
      orderId: id,
      status: 'CANCELLED',
      message: 'Order cancelled by customer'
    }
  });

  res.json({
    success: true,
    data: updatedOrder
  });
}));

export default router;