# SwaadEats - Premium Food Delivery Platform

A modern, full-stack food delivery platform built with cutting-edge technologies, featuring real-time order tracking, AI-powered recommendations, and a beautiful user experience.

## 🚀 Features

### Core Features
- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Real-time Order Tracking**: Live updates with Socket.IO integration
- **AI-Powered Recommendations**: Smart meal suggestions based on user preferences
- **Smart Notifications**: Real-time push notifications for order updates
- **Multi-cuisine Menu**: Indian, Continental, Chinese, and more
- **Flexible Subscription Plans**: Basic, Premium, and Family plans
- **Secure Authentication**: JWT-based auth with role-based access control
- **Payment Integration**: Ready for Stripe/PayPal integration
- **Admin Dashboard**: Complete order and menu management system

### Technical Features
- **Full-Stack TypeScript**: Type-safe development across frontend and backend
- **Real-time Communication**: Socket.IO for live updates
- **Modern Database**: PostgreSQL with Prisma ORM
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Performance Optimized**: Next.js 16 with advanced optimizations
- **Comprehensive Testing**: Jest testing suite for both frontend and backend
- **Production Ready**: Docker containerization with Nginx reverse proxy
- **Security First**: Rate limiting, CORS, helmet, and security headers

## 🛠 Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Radix UI** - Accessible component primitives
- **React Hook Form** - Performant form handling
- **Zod** - Schema validation
- **Axios** - HTTP client
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js 20** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type-safe server development
- **Prisma** - Modern database toolkit
- **PostgreSQL** - Relational database
- **Socket.IO** - Real-time bidirectional communication
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger
- **Compression** - Response compression

### DevOps & Tools
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Nginx** - Reverse proxy and load balancer
- **Jest** - Testing framework
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📦 Installation

### Prerequisites
- Node.js 20 or higher
- PostgreSQL 15 or higher
- Redis (optional, for caching)
- Docker & Docker Compose (for containerized deployment)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd swaadeats
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Environment Setup**
   
   Create `.env` files:
   
   **Backend (.env)**
   ```env
   NODE_ENV=development
   PORT=12001
   DATABASE_URL="postgresql://username:password@localhost:5432/swaadeats"
   JWT_SECRET="your-super-secret-jwt-key"
   REDIS_URL="redis://localhost:6379"
   ```
   
   **Frontend (.env.local)**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:12001/api
   NEXT_PUBLIC_SOCKET_URL=http://localhost:12001
   ```

4. **Database Setup**
   ```bash
   cd backend
   npx prisma generate
   npx prisma db push
   # Optional: Seed database
   npx prisma db seed
   ```

5. **Start Development Servers**
   ```bash
   # Backend (Terminal 1)
   cd backend
   npm run dev
   
   # Frontend (Terminal 2)
   cd frontend
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:12000
   - Backend API: http://localhost:12001
   - API Documentation: http://localhost:12001/api/docs

## 🐳 Docker Deployment

### Quick Start with Docker Compose

1. **Clone and navigate to project**
   ```bash
   git clone <repository-url>
   cd swaadeats
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your production values
   ```

3. **Build and start services**
   ```bash
   docker-compose up -d
   ```

4. **Initialize database**
   ```bash
   docker-compose exec backend npx prisma db push
   docker-compose exec backend npx prisma db seed
   ```

5. **Access the application**
   - Application: http://localhost
   - API: http://localhost/api

### Production Deployment

For production deployment, update the following:

1. **SSL Certificates**: Add SSL certificates to `nginx/ssl/`
2. **Environment Variables**: Update all secrets and URLs
3. **Database**: Use managed PostgreSQL service
4. **Monitoring**: Add logging and monitoring solutions
5. **Backup**: Implement database backup strategy

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test                # Run tests once
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Run tests with coverage
```

### Frontend Tests
```bash
cd frontend
npm test                # Run tests once
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Run tests with coverage
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh JWT token

### Menu Endpoints
- `GET /api/menu/categories` - Get menu categories
- `GET /api/menu/items` - Get menu items
- `GET /api/menu/featured` - Get featured items
- `GET /api/menu/items/:id` - Get specific item

### Order Endpoints
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get specific order
- `PUT /api/orders/:id/status` - Update order status

### Subscription Endpoints
- `GET /api/plans` - Get subscription plans
- `POST /api/subscriptions` - Create subscription
- `GET /api/subscriptions` - Get user subscriptions
- `PUT /api/subscriptions/:id` - Update subscription

## 🔧 Configuration

### Environment Variables

#### Backend
| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3001` |
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `JWT_SECRET` | JWT signing secret | Required |
| `REDIS_URL` | Redis connection string | Optional |

#### Frontend
| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | Required |
| `NEXT_PUBLIC_SOCKET_URL` | Socket.IO server URL | Required |

## 🚀 Performance Optimizations

### Frontend
- **Next.js App Router**: Latest routing with streaming
- **Image Optimization**: Next.js Image component with WebP
- **Code Splitting**: Automatic route-based splitting
- **Bundle Analysis**: Webpack bundle analyzer
- **Caching**: Aggressive caching strategies

### Backend
- **Database Indexing**: Optimized database queries
- **Response Compression**: Gzip compression
- **Rate Limiting**: API rate limiting
- **Connection Pooling**: Database connection pooling
- **Caching**: Redis caching layer

## 🔒 Security Features

- **Authentication**: JWT-based authentication
- **Authorization**: Role-based access control
- **Input Validation**: Zod schema validation
- **SQL Injection Protection**: Prisma ORM
- **XSS Protection**: Helmet security headers
- **CORS**: Configured CORS policies
- **Rate Limiting**: API rate limiting
- **Password Hashing**: Bcrypt password hashing

## 📱 Mobile Responsiveness

The application is fully responsive and optimized for:
- **Desktop**: Full-featured experience
- **Tablet**: Optimized layout and navigation
- **Mobile**: Touch-friendly interface with mobile-first design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Urban Eats** - Inspiration for the project
- **Next.js Team** - Amazing React framework
- **Prisma Team** - Excellent database toolkit
- **Tailwind CSS** - Beautiful utility-first CSS
- **Framer Motion** - Smooth animations

## 📞 Support

For support, email support@swaadeats.com or join our Slack channel.

---

**Built with ❤️ by the SwaadEats Team**