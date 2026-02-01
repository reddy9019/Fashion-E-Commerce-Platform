const { sequelize, User, Product, Category, ProductImage } = require('./models');
const bcrypt = require('bcrypt');

const importData = async () => {
    try {
        await sequelize.sync({ force: true });

        // Users
        const salt = await bcrypt.genSalt(10);
        const adminPassword = await bcrypt.hash('admin123', salt);
        const userPassword = await bcrypt.hash('user123', salt);

        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@richclub.com',
            password_hash: adminPassword,
            role: 'admin'
        });

        const normalUser = await User.create({
            name: 'Test User',
            email: 'user@richclub.com',
            password_hash: userPassword,
            role: 'user'
        });

        // Categories
        const tshirts = await Category.create({ name: 'T-Shirts', image_url: '/uploads/cat-tshirt.jpg' });
        const hoodies = await Category.create({ name: 'Hoodies', image_url: '/uploads/cat-hoodie.jpg' });
        const accessories = await Category.create({ name: 'Accessories', image_url: '/uploads/cat-acc.jpg' });

        // Products
        const prod1 = await Product.create({
            name: 'Classic White Tee',
            description: 'Premium cotton classic white t-shirt.',
            price: 29.99,
            stock: 100,
            category_id: tshirts.id,
            fabric: '100% Cotton',
            care_instructions: 'Machine wash cold'
        });
        await ProductImage.create({ product_id: prod1.id, image_url: '/uploads/p1.jpg' });

        const prod2 = await Product.create({
            name: 'Streetwear Hoodie Black',
            description: 'Oversized black hoodie with graphic print.',
            price: 59.99,
            discount_price: 49.99,
            stock: 50,
            category_id: hoodies.id,
            fabric: 'Fleece',
            care_instructions: 'Dry clean only'
        });
        await ProductImage.create({ product_id: prod2.id, image_url: '/uploads/p2.jpg' });

        console.log('Data Imported!');
        process.exit();

    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
