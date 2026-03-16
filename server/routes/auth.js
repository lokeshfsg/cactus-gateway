const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const auth = require('../middleware/auth');

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET || 'cactus_gateway_secret_key', {
      expiresIn: '7d'
    });

    res.json({ 
      success: true, 
      message: 'Login successful', 
      token,
      admin: {
        id: admin._id,
        email: admin.email
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error logging in', error: error.message });
  }
});

// Verify token
router.get('/verify', auth, async (req, res) => {
  res.json({ success: true, message: 'Token is valid' });
});

// Create initial admin (run once)
router.post('/init', async (req, res) => {
  try {
    const existingAdmin = await Admin.findOne({ email: 'admin@cactusgateway.com' });
    if (existingAdmin) {
      return res.status(400).json({ success: false, message: 'Admin already exists' });
    }
    
    const admin = new Admin({
      email: 'admin@cactusgateway.com',
      password: 'cactus2024'
    });
    await admin.save();
    
    res.json({ success: true, message: 'Admin created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating admin', error: error.message });
  }
});

module.exports = router;

