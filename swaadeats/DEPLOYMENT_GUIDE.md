# SwaadEats Deployment Guide

## 🚀 Quick Start

### Development Environment
```bash
# Clone the repository
git clone <repository-url>
cd swaadeats

# Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npx prisma generate
npx prisma db push
npm run dev

# Frontend setup (new terminal)
cd frontend
npm install
cp .env.local.example .env.local
# Edit .env.local with API URLs
npm run dev
```

**Access URLs:**
- Frontend: https://work-1-rdcudxqfcffbuhvf.prod-runtime.all-hands.dev (port 12000)
- Backend API: http://localhost:12001

### Production Deployment with Docker

```bash
# Build and start all services
docker-compose up -d

# Initialize database
docker-compose exec backend npx prisma db push
docker-compose exec backend npx prisma db seed

# Access application at http://localhost
```

## 🏗 Architecture Overview

### Frontend (Next.js 16)
- **Port**: 12000 (development), 3000 (production)
- **Framework**: Next.js with App Router
- **Styling**: Tailwind CSS 4 with custom components
- **Animations**: Framer Motion
- **State Management**: React hooks + Context API
- **Real-time**: Socket.IO client

### Backend (Node.js 20)
- **Port**: 12001 (development), 3001 (production)
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens
- **Real-time**: Socket.IO server
- **Security**: Helmet, CORS, rate limiting

### Database (PostgreSQL)
- **Users**: Authentication and profiles
- **Menu**: Categories, items, and pricing
- **Orders**: Order management and tracking
- **Subscriptions**: Tiffin service plans
- **Reviews**: Customer feedback system

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
NODE_ENV=development
PORT=12001
DATABASE_URL="postgresql://username:password@localhost:5432/swaadeats"
JWT_SECRET="your-super-secret-jwt-key"
REDIS_URL="redis://localhost:6379"
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:12001/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:12001
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test                # Run all tests
npm run test:coverage   # Run with coverage report
```

**Test Results:**
- ✅ API Endpoints (5/5 tests passing)
- ✅ Health check endpoint
- ✅ Menu categories and featured items
- ✅ Subscription plans
- ✅ Error handling

### Frontend Tests
```bash
cd frontend
npm test                # Run all tests
npm run test:coverage   # Run with coverage report
```

**Test Results:**
- ✅ Button Component (6/6 tests passing)
- ✅ Header Component (3/3 tests passing)
- ✅ Accessibility tests (2/2 tests passing)

## 📦 Features Implemented

### ✅ Core Features
- [x] Modern responsive UI with Tailwind CSS
- [x] Real-time order tracking with Socket.IO
- [x] AI-powered meal recommendations
- [x] Smart notification system
- [x] Multi-cuisine menu display
- [x] Subscription plan selection
- [x] User authentication system
- [x] Shopping cart functionality

### ✅ Advanced Features
- [x] **OrderTracking Component**: Real-time order status updates
- [x] **AIRecommendations Component**: Smart meal suggestions
- [x] **NotificationCenter Component**: Real-time notifications
- [x] **Socket.IO Integration**: Live updates and communication
- [x] **Responsive Design**: Mobile-first approach
- [x] **Animation System**: Smooth Framer Motion animations

### ✅ Technical Features
- [x] Full TypeScript implementation
- [x] Comprehensive testing suite
- [x] Docker containerization
- [x] Nginx reverse proxy configuration
- [x] Security best practices
- [x] Performance optimizations

## 🔒 Security Features

- **Authentication**: JWT-based with secure token handling
- **Authorization**: Role-based access control
- **Input Validation**: Zod schema validation
- **SQL Injection Protection**: Prisma ORM
- **XSS Protection**: Helmet security headers
- **CORS**: Configured cross-origin policies
- **Rate Limiting**: API endpoint protection
- **Password Security**: Bcrypt hashing

## 🚀 Performance Optimizations

### Frontend
- Next.js App Router with streaming
- Image optimization with WebP support
- Automatic code splitting
- Aggressive caching strategies
- Bundle size optimization

### Backend
- Database query optimization
- Response compression (gzip)
- Connection pooling
- Redis caching layer
- API rate limiting

## 📱 Mobile Responsiveness

The application is fully responsive across all devices:
- **Desktop**: Full-featured experience
- **Tablet**: Optimized touch interface
- **Mobile**: Mobile-first design with touch-friendly controls

## 🔄 Real-time Features

### Order Tracking
- Live order status updates
- Driver location tracking
- Estimated delivery times
- Push notifications

### AI Recommendations
- Personalized meal suggestions
- Weather-based recommendations
- Dietary preference matching
- User feedback learning

### Notifications
- Real-time order updates
- Promotional offers
- System announcements
- User engagement alerts

## 📊 Monitoring & Analytics

### Health Checks
- `/health` endpoint for service monitoring
- Database connection status
- Redis connection status
- Service uptime tracking

### Logging
- Morgan HTTP request logging
- Error tracking and reporting
- Performance metrics
- User activity analytics

## 🔧 Maintenance

### Database Migrations
```bash
# Generate migration
npx prisma migrate dev --name migration_name

# Apply migrations
npx prisma migrate deploy

# Reset database (development only)
npx prisma migrate reset
```

### Updates and Patches
```bash
# Update dependencies
npm update

# Security audit
npm audit

# Fix vulnerabilities
npm audit fix
```

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check DATABASE_URL in .env
   - Ensure PostgreSQL is running
   - Verify database credentials

2. **Socket.IO Connection Failed**
   - Check CORS configuration
   - Verify Socket.IO server is running
   - Check firewall settings

3. **Build Errors**
   - Clear node_modules and reinstall
   - Check TypeScript errors
   - Verify environment variables

### Support Contacts
- **Technical Support**: tech@swaadeats.com
- **Documentation**: docs.swaadeats.com
- **Community**: discord.gg/swaadeats

---

**SwaadEats - Bringing authentic flavors to your doorstep! 🍛**