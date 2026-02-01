const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const testCreate = async (token) => {
    try {
        const form = new FormData();
        form.append('name', 'Test Product');
        form.append('description', 'Test Description');
        form.append('price', 100);
        form.append('stock', 10);
        form.append('category_id', 1); // Assuming category 1 exists
        form.append('fabric', 'Cotton');
        form.append('care_instructions', 'Wash cold');

        // Create a dummy file
        const dummyPath = path.join(__dirname, 'test_image.jpg');
        fs.writeFileSync(dummyPath, 'dummy content');
        form.append('images', fs.createReadStream(dummyPath));

        const response = await axios.post('http://localhost:5000/api/products', form, {
            headers: {
                ...form.getHeaders(),
                Authorization: `Bearer ${token}`
            }
        });

        console.log('Success:', response.data);
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
};

const token = process.argv[2];
if (!token) {
    console.log("Please provide token as argument");
} else {
    testCreate(token);
}
