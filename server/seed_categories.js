const { Category } = require('./models');
const dotenv = require('dotenv');

dotenv.config();

const seedCategories = async () => {
    try {
        const count = await Category.count();
        if (count === 0) {
            await Category.bulkCreate([
                { name: 'T-Shirts', description: 'Premium T-Shirts' },
                { name: 'Hoodies', description: 'Cozy Hoodies' },
                { name: 'Accessories', description: 'Essential Accessories' }
            ]);
            console.log('Categories seeded.');
        } else {
            console.log('Categories already exist.');
        }
    } catch (error) {
        console.error('Seeding Failed:', error);
    }
    process.exit();
};

seedCategories();
