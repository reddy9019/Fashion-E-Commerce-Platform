const jwt = require('jsonwebtoken');
const { User } = require('./models');
const dotenv = require('dotenv');

dotenv.config();

const generateToken = async () => {
    try {
        const user = await User.findOne({ where: { role: 'admin' } });
        if (!user) {
            console.error("No admin user found!");
            process.exit(1);
        }

        const fs = require('fs');
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: '30d',
        });
        fs.writeFileSync('token.txt', token);
        console.log('Token written to token.txt');
    } catch (error) {
        console.error(error);
    }
    process.exit();
};

generateToken();
