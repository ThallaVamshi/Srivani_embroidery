
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// GET API - Test route
app.get('/', (req, res) => {
  res.send('Welcome to Srivani Embroidery Backend - Nodemon Test!');
});

// GET API - Get all products
app.get('/api/products', (req, res) => {
  const products = [
    {
      id: 1,
      name: 'Floral Embroidery',
      price: 500
    },
    {
      id: 2,
      name: 'Peacock Embroidery',
      price: 800
    },
    {
      id: 3,
      name: 'Bridal Embroidery',
      price: 1200
    },
    {
      id: 4,
      name: 'Leaf Embroidery',
      price: 350
    }
  ];

  res.json(products);
});

// POST API - Add a new product
app.post('/api/products', (req, res) => {
  const newProduct = req.body;

  res.status(201).json({
    message: 'Product added successfully!',
    product: newProduct
  });
});

// PUT API - Update a product
app.put('/api/products/:id', (req, res) => {
  const productId = req.params.id;
  const updatedProduct = req.body;

  res.json({
    message: 'Product updated successfully!',
    id: productId,
    product: updatedProduct
  });
});

// DELETE API - Delete a product
app.delete('/api/products/:id', (req, res) => {
  const productId = req.params.id;

  res.json({
    message: 'Product deleted successfully!',
    id: productId
  });
});

// Server configuration
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
