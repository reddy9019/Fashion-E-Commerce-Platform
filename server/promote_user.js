const { User } = require('./models');
const dotenv = require('dotenv');

dotenv.config();

const promoteUser = async () => {
    try {
        const user = await User.findOne();
        if (user) {
            user.role = 'admin';
            await user.save();
            console.log(`Promoted user ${user.email} to admin.`);
        } else {
            console.log('No users found.');
        }
    } catch (error) {
        console.error('Promotion Failed:', error);
    }
    process.exit();
};

promoteUser();
