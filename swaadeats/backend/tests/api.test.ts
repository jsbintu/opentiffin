import request from 'supertest';
import express from 'express';
import cors from 'cors';

// Create a simple test app
const createTestApp = () => {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  });

  // Mock menu endpoints
  app.get('/api/menu/categories', (req, res) => {
    res.json({
      success: true,
      data: [
        { id: '1', name: 'Indian Classics', slug: 'indian-classics', isActive: true, sortOrder: 1 },
        { id: '2', name: 'Continental', slug: 'continental', isActive: true, sortOrder: 2 },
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
        }
      ]
    });
  });

  // Mock plans endpoint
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
        }
      ]
    });
  });

  return app;
};

describe('API Endpoints', () => {
  let app: express.Application;

  beforeAll(() => {
    app = createTestApp();
  });

  describe('GET /api/health', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'healthy');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
    });
  });

  describe('GET /api/menu/categories', () => {
    it('should return menu categories', async () => {
      const response = await request(app)
        .get('/api/menu/categories')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(response.body.data[0]).toHaveProperty('id');
      expect(response.body.data[0]).toHaveProperty('name');
      expect(response.body.data[0]).toHaveProperty('slug');
    });
  });

  describe('GET /api/menu/featured', () => {
    it('should return featured menu items', async () => {
      const response = await request(app)
        .get('/api/menu/featured')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
      
      const item = response.body.data[0];
      expect(item).toHaveProperty('id');
      expect(item).toHaveProperty('name');
      expect(item).toHaveProperty('price');
      expect(item).toHaveProperty('avgRating');
      expect(typeof item.price).toBe('number');
      expect(typeof item.avgRating).toBe('number');
    });
  });

  describe('GET /api/plans', () => {
    it('should return subscription plans', async () => {
      const response = await request(app)
        .get('/api/plans')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThan(0);
      
      const plan = response.body.data[0];
      expect(plan).toHaveProperty('id');
      expect(plan).toHaveProperty('name');
      expect(plan).toHaveProperty('price');
      expect(plan).toHaveProperty('duration');
      expect(typeof plan.price).toBe('number');
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for non-existent routes', async () => {
      await request(app)
        .get('/api/non-existent')
        .expect(404);
    });
  });
});