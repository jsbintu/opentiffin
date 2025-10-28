import express from 'express';
import { prisma } from '../services/database';
import { asyncHandler } from '../middleware/errorHandler';
import { AuthRequest } from '../middleware/auth';

const router = express.Router();

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
router.get('/profile', asyncHandler(async (req: AuthRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.id },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      phone: true,
      avatar: true,
      dateOfBirth: true,
      gender: true,
      preferences: true,
      loyaltyPoints: true,
      referralCode: true,
      createdAt: true
    }
  });

  res.json({
    success: true,
    data: user
  });
}));

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
router.put('/profile', asyncHandler(async (req: AuthRequest, res) => {
  const { firstName, lastName, phone, dateOfBirth, gender, preferences } = req.body;

  const user = await prisma.user.update({
    where: { id: req.user!.id },
    data: {
      firstName,
      lastName,
      phone,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
      gender,
      preferences
    },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      phone: true,
      avatar: true,
      dateOfBirth: true,
      gender: true,
      preferences: true,
      loyaltyPoints: true,
      referralCode: true,
      createdAt: true
    }
  });

  res.json({
    success: true,
    data: user
  });
}));

// @desc    Get user addresses
// @route   GET /api/users/addresses
// @access  Private
router.get('/addresses', asyncHandler(async (req: AuthRequest, res) => {
  const addresses = await prisma.address.findMany({
    where: { userId: req.user!.id },
    orderBy: [
      { isDefault: 'desc' },
      { createdAt: 'desc' }
    ]
  });

  res.json({
    success: true,
    data: addresses
  });
}));

// @desc    Add user address
// @route   POST /api/users/addresses
// @access  Private
router.post('/addresses', asyncHandler(async (req: AuthRequest, res) => {
  const { type, label, street, city, state, postalCode, country, latitude, longitude, instructions, isDefault } = req.body;

  // If this is set as default, unset other default addresses
  if (isDefault) {
    await prisma.address.updateMany({
      where: { userId: req.user!.id, isDefault: true },
      data: { isDefault: false }
    });
  }

  const address = await prisma.address.create({
    data: {
      userId: req.user!.id,
      type,
      label,
      street,
      city,
      state,
      postalCode,
      country: country || 'Canada',
      latitude,
      longitude,
      instructions,
      isDefault: isDefault || false
    }
  });

  res.status(201).json({
    success: true,
    data: address
  });
}));

// @desc    Update user address
// @route   PUT /api/users/addresses/:id
// @access  Private
router.put('/addresses/:id', asyncHandler(async (req: AuthRequest, res) => {
  const { id } = req.params;
  const { type, label, street, city, state, postalCode, country, latitude, longitude, instructions, isDefault } = req.body;

  // Verify address belongs to user
  const existingAddress = await prisma.address.findFirst({
    where: { id, userId: req.user!.id }
  });

  if (!existingAddress) {
    return res.status(404).json({ error: 'Address not found' });
  }

  // If this is set as default, unset other default addresses
  if (isDefault) {
    await prisma.address.updateMany({
      where: { userId: req.user!.id, isDefault: true, id: { not: id } },
      data: { isDefault: false }
    });
  }

  const address = await prisma.address.update({
    where: { id },
    data: {
      type,
      label,
      street,
      city,
      state,
      postalCode,
      country,
      latitude,
      longitude,
      instructions,
      isDefault
    }
  });

  res.json({
    success: true,
    data: address
  });
}));

// @desc    Delete user address
// @route   DELETE /api/users/addresses/:id
// @access  Private
router.delete('/addresses/:id', asyncHandler(async (req: AuthRequest, res) => {
  const { id } = req.params;

  // Verify address belongs to user
  const existingAddress = await prisma.address.findFirst({
    where: { id, userId: req.user!.id }
  });

  if (!existingAddress) {
    return res.status(404).json({ error: 'Address not found' });
  }

  await prisma.address.delete({
    where: { id }
  });

  res.json({
    success: true,
    message: 'Address deleted successfully'
  });
}));

export default router;