const { User, Product, Order, Category } = require('./models');
const dotenv = require('dotenv');

dotenv.config();

const checkDb = async () => {
    try {
        const users = await User.findAll({ attributes: ['id', 'name', 'email', 'role'] });
        const productCount = await Product.count();
        const orderCount = await Order.count();
        const categoryCount = await Category.count();

        console.log('--- DB CHECK ---');
        console.log(`Products: ${productCount}`);
        console.log(`Orders: ${orderCount}`);
        console.log(`Categories: ${categoryCount}`);
        const categories = await Category.findAll();
        categories.forEach(c => console.log(`Cat: ${c.id} - ${c.name}`));
        console.log('--- USERS ---');
        users.forEach(u => console.log(`${u.id}: ${u.name} (${u.email}) - Role: ${u.role}`));
        console.log('----------------');
    } catch (error) {
        console.error('DB Check Failed:', error);
    }
    process.exit();
};

checkDb();
