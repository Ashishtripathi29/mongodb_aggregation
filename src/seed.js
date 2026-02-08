const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
const { fakerEN_IN: faker } = require('@faker-js/faker');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));


const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany({});
        await Product.deleteMany({});
        await Order.deleteMany({});
        console.log('Cleared existing data');

        // Create Users
        const upCities = [
            'Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Meerut',
            'Ghaziabad', 'Prayagraj', 'Bareilly', 'Aligarh', 'Moradabad',
            'Saharanpur', 'Gorakhpur', 'Noida', 'Firozabad', 'Jhansi',
            'Muzaffarnagar', 'Mathura', 'Ayodhya', 'Rampur', 'Shahjahanpur'
        ];

        const upFirstNames = [
            'Amit', 'Rahul', 'Priya', 'Anjali', 'Ravi', 'Sneha', 'Mohd', 'Fatima', 'Vivek', 'Pooja',
            'Sanjay', 'Deepak', 'Neha', 'Kabir', 'Arjun', 'Riya', 'Aditya', 'Ishaan', 'Kavita', 'Rohan'
        ];

        const upLastNames = [
            'Sharma', 'Verma', 'Singh', 'Yadav', 'Gupta', 'Tripathi', 'Shukla', 'Mishra', 'Pandey', 'Tiwari',
            'Khan', 'Ali', 'Chaudhary', 'Dubey', 'Saxena', 'Srivastava', 'Maurya', 'Kaushik', 'Agrawal', 'Joshi'
        ];

        const users = [];
        for (let i = 0; i < 50; i++) {
            const firstName = faker.helpers.arrayElement(upFirstNames);
            const lastName = faker.helpers.arrayElement(upLastNames);
            const fullName = `${firstName} ${lastName}`;
            const email = faker.internet.email({ firstName, lastName, provider: 'example.in' });

            users.push({
                name: fullName,
                email: email,
                age: faker.number.int({ min: 18, max: 80 }),
                location: faker.helpers.arrayElement(upCities)
            });
        }
        const createdUsers = await User.insertMany(users);
        console.log(`Created ${createdUsers.length} users`);

        // Create Products
        const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'];
        const products = [];
        for (let i = 0; i < 100; i++) {
            products.push({
                name: faker.commerce.productName(),
                category: faker.helpers.arrayElement(categories),
                price: parseFloat(faker.commerce.price()),
                inStock: faker.datatype.boolean()
            });
        }
        const createdProducts = await Product.insertMany(products);
        console.log(`Created ${createdProducts.length} products`);

        // Create Orders
        const orders = [];
        for (let i = 0; i < 200; i++) {
            const randomUser = faker.helpers.arrayElement(createdUsers);
            const randomProducts = faker.helpers.arrayElements(createdProducts, faker.number.int({ min: 1, max: 5 }));

            const items = randomProducts.map(product => ({
                productId: product._id,
                quantity: faker.number.int({ min: 1, max: 3 })
            }));

            orders.push({
                userId: randomUser._id,
                date: faker.date.past(),
                status: faker.helpers.arrayElement(['completed', 'pending', 'cancelled']),
                items: items
            });
        }
        await Order.insertMany(orders);
        console.log(`Created ${orders.length} orders`);

        console.log('Seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seedData();
