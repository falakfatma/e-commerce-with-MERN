import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userModule from './db/user.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';


// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Your Vite dev server
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// GET /api/login - Check authentication
app.get('/api/login', (req, res) => {
  try {
    if (req.cookies.token) {
      jwt.verify(req.cookies.token, 'secretkey', (err, decoded) => {
        if (err) {
          return res.status(401).json({ message: 'Invalid token' });
        } else {
          return res.json({ message: 'User is authenticated', user: decoded });
        }
      });
    } else {
      return res.json({ message: 'No token found', token: null });
    }
  } catch (error) {
    console.error('GET /api/login error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/login - Login user
app.post('/api/login', async (req, res) => {
  try {
    console.log('Login attempt:', req.body);
    let { password, email } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }
    
    // Find user
    let user = await userModule.findOne({ email });
    console.log('User found:', user ? 'Yes' : 'No');
    
    if (!user) {
      return res.status(400).json({ message: 'User does not exist' });
    }
    
    // Compare password
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    
    if (isMatch) {
      let token = jwt.sign({ email, id: user._id }, 'secretkey');
      res.cookie('token', token, {
        httpOnly: true,
        secure: false, // Set to true in production with HTTPS
        sameSite: 'lax'
      });
      return res.json({ 
        message: 'Login successful',
        user: {
          id: user._id,
          email: user.email,
          username: user.username
        }
      });
    } else {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Server error during login' });
  }
});

// POST /api/register - Register new user
app.post('/api/register', async (req, res) => {
  try {
    console.log('Registration attempt:', req.body);
    let { name, password, email } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    
    // Check if user exists
    let user = await userModule.findOne({ email });
    console.log('Existing user check:', user ? 'User exists' : 'New user');
    
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Hash password
    const saltRounds = 10;
    const hash = await bcrypt.hash(password, saltRounds);
    
    // Create new user
    let newUser = new userModule({
      username: name,
      email,
      passwordHash: hash,
    });
    
    await newUser.save();
    console.log('User saved successfully');
    
    // Create token
    let token = jwt.sign({ email, id: newUser._id }, 'secretkey');
    res.cookie('token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax'
    });
    
    return res.status(201).json({ 
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        email: newUser.email,
        username: newUser.username
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ message: 'Server error during registration' });
  }
});
// app.get('/products', (req, res) => {
//   res.json({ products: ['Product1', 'Product2', 'Product3'] });
// });
app.post('/product/:id', (req, res) => {
  const newProduct = req.body;
  console.log('Creating product:', newProduct);
  // Product.create(newProduct);
  // Here you would normally save the product to the database
  res.status(201).json({ message: 'Product created', product: newProduct });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(5001, () => {
  console.log('Server running on port 5001');
});