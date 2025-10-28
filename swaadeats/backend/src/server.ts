import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);

// Environment variables
const PORT = process.env.PORT || 12001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:12000';

// Middleware
app.use(helmet({
  crossOriginEmbedderPolicy: false,
  contentSecurityPolicy: false,
}));

app.use(cors({
  origin: [FRONTEND_URL, 'http://localhost:12000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: [FRONTEND_URL, 'http://localhost:12000'],
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Basic routes
app.get('/', (req, res) => {
  res.json({
    message: 'SwaadEats API Server',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Mock API endpoints for frontend development
app.get('/api/menu/categories', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: '1', name: 'Indian Classics', slug: 'indian-classics', isActive: true, sortOrder: 1 },
      { id: '2', name: 'Continental', slug: 'continental', isActive: true, sortOrder: 2 },
      { id: '3', name: 'Chinese', slug: 'chinese', isActive: true, sortOrder: 3 },
      { id: '4', name: 'Desserts', slug: 'desserts', isActive: true, sortOrder: 4 },
    ]
  });
});

app.get('/api/menu/featured', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: '1',
        name: 'Butter Chicken Tiffin',
        slug: 'butter-chicken-tiffin',
        description: 'Creamy tomato-based curry with tender chicken',
        price: 18.99,
        images: ['https://via.placeholder.com/400x300'],
        isVegetarian: false,
        avgRating: 4.9,
        reviewCount: 156
      },
      {
        id: '2',
        name: 'Paneer Makhani',
        slug: 'paneer-makhani',
        description: 'Rich and creamy cottage cheese curry',
        price: 16.99,
        images: ['https://via.placeholder.com/400x300'],
        isVegetarian: true,
        avgRating: 4.8,
        reviewCount: 89
      }
    ]
  });
});

app.get('/api/plans', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: '1',
        name: 'Basic Tiffin',
        slug: 'basic-tiffin',
        description: 'Perfect for individuals',
        price: 299,
        duration: 'MONTHLY',
        isActive: true
      },
      {
        id: '2',
        name: 'Premium Tiffin',
        slug: 'premium-tiffin',
        description: 'Most popular choice',
        price: 499,
        duration: 'MONTHLY',
        isActive: true
      }
    ]
  });
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Error handling
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', error);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
server.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`🚀 SwaadEats API Server running on port ${PORT}`);
  console.log(`📱 Frontend URL: ${FRONTEND_URL}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

export { app, server, io };