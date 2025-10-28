import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
});

export async function initializeDatabase() {
  try {
    await prisma.$connect();
    console.log('Database connection established');
    
    // Run any initial setup or migrations here
    await seedInitialData();
  } catch (error) {
    console.error('Database connection failed:', error);
    throw error;
  }
}

async function seedInitialData() {
  try {
    // Check if we already have data
    const userCount = await prisma.user.count();
    if (userCount > 0) {
      console.log('Database already seeded');
      return;
    }

    console.log('Seeding initial data...');

    // Create categories
    const indianCategory = await prisma.category.create({
      data: {
        name: 'Indian',
        slug: 'indian',
        description: 'Authentic Indian cuisine with traditional flavors',
        sortOrder: 1,
      },
    });

    const globalCategory = await prisma.category.create({
      data: {
        name: 'Global',
        slug: 'global',
        description: 'International dishes from around the world',
        sortOrder: 2,
      },
    });

    const saladCategory = await prisma.category.create({
      data: {
        name: 'Salads',
        slug: 'salads',
        description: 'Fresh and healthy salad options',
        sortOrder: 3,
      },
    });

    // Create sample menu items
    const menuItems = [
      {
        name: 'Dal Maharani',
        slug: 'dal-maharani',
        description: 'Rich and creamy black lentils cooked with butter and spices',
        shortDescription: 'Creamy black lentils with aromatic spices',
        categoryId: indianCategory.id,
        price: 12.99,
        isVegetarian: true,
        spiceLevel: 'MEDIUM',
        calories: 280,
        protein: 15.5,
        carbs: 35.2,
        fat: 8.1,
        ingredients: ['Black lentils', 'Butter', 'Cream', 'Tomatoes', 'Onions', 'Ginger', 'Garlic', 'Spices'],
        preparationTime: 45,
        tags: ['popular', 'comfort-food'],
        images: ['/images/dal-maharani.jpg'],
      },
      {
        name: 'Shahi Paneer',
        slug: 'shahi-paneer',
        description: 'Cottage cheese cubes in rich, creamy tomato-based gravy',
        shortDescription: 'Royal paneer in creamy tomato gravy',
        categoryId: indianCategory.id,
        price: 15.99,
        isVegetarian: true,
        spiceLevel: 'MILD',
        calories: 320,
        protein: 18.2,
        carbs: 12.5,
        fat: 22.8,
        ingredients: ['Paneer', 'Tomatoes', 'Cashews', 'Cream', 'Onions', 'Spices'],
        preparationTime: 30,
        tags: ['chef-special', 'rich'],
        images: ['/images/shahi-paneer.jpg'],
      },
      {
        name: 'Tofu Fried Rice',
        slug: 'tofu-fried-rice',
        description: 'Wok-tossed rice with crispy tofu and fresh vegetables',
        shortDescription: 'Asian-style fried rice with tofu',
        categoryId: globalCategory.id,
        price: 13.99,
        isVegetarian: true,
        isVegan: true,
        spiceLevel: 'MILD',
        calories: 380,
        protein: 12.8,
        carbs: 58.3,
        fat: 11.2,
        ingredients: ['Rice', 'Tofu', 'Mixed vegetables', 'Soy sauce', 'Garlic', 'Ginger'],
        preparationTime: 20,
        tags: ['healthy', 'vegan'],
        images: ['/images/tofu-fried-rice.jpg'],
      },
      {
        name: 'Kale Quinoa Salad',
        slug: 'kale-quinoa-salad',
        description: 'Nutritious kale and quinoa salad with fresh vegetables and dressing',
        shortDescription: 'Healthy kale and quinoa power salad',
        categoryId: saladCategory.id,
        price: 11.99,
        isVegetarian: true,
        isVegan: true,
        spiceLevel: 'MILD',
        calories: 220,
        protein: 8.5,
        carbs: 28.7,
        fat: 9.3,
        fiber: 6.2,
        ingredients: ['Kale', 'Quinoa', 'Cherry tomatoes', 'Cucumber', 'Red onion', 'Lemon dressing'],
        preparationTime: 15,
        tags: ['healthy', 'superfood', 'gluten-free'],
        images: ['/images/kale-quinoa-salad.jpg'],
      },
    ];

    for (const item of menuItems) {
      await prisma.menuItem.create({ data: item });
    }

    // Create plans
    const plans = [
      {
        name: 'Regular Plan',
        slug: 'regular',
        description: 'Perfect for individuals with moderate appetite',
        shortDescription: 'Ideal for daily meals',
        type: 'REGULAR',
        duration: 'MONTHLY',
        price: 160.00,
        originalPrice: 199.00,
        features: [
          '1 Dal of your choice (8 oz)',
          '1 Veg/Non-veg dish (8 oz)',
          '4 Rotis or 2 Roti + Rice',
          'Salad + Achar (Optional)',
          'Dessert twice a week'
        ],
        maxMealsPerDay: 1,
        maxMealsPerWeek: 7,
      },
      {
        name: 'Large Plan',
        slug: 'large',
        description: 'Great for those with bigger appetite or sharing',
        shortDescription: 'More food, more variety',
        type: 'LARGE',
        duration: 'MONTHLY',
        price: 175.00,
        originalPrice: 219.00,
        features: [
          '1 Dal of your choice (12 oz)',
          '1 Veg/Non-veg dish (12 oz)',
          '8 Rotis or 4 Roti + Rice',
          'Salad + Achar (Optional)',
          'Dessert twice a week'
        ],
        maxMealsPerDay: 1,
        maxMealsPerWeek: 7,
      },
      {
        name: 'Premium Plan',
        slug: 'premium',
        description: 'Ultimate food experience with maximum variety',
        shortDescription: 'Premium experience with all options',
        type: 'PREMIUM',
        duration: 'MONTHLY',
        price: 216.00,
        originalPrice: 270.00,
        features: [
          '1 Dal of your choice (12 oz)',
          '1 Veg/Non-veg dish (12 oz)',
          '8 Rotis or 4 Roti + Rice',
          'Salad + Achar included',
          'Raita included',
          'Daily dessert',
          'Access to all menu categories'
        ],
        maxMealsPerDay: 1,
        maxMealsPerWeek: 7,
      },
    ];

    for (const plan of plans) {
      await prisma.plan.create({ data: plan });
    }

    console.log('✅ Initial data seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
  }
}

export { prisma };

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});