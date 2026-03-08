const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const asyncHandler = require('../utils/asyncHandler');
const Admin = require('../models/Admin');

const createToken = (admin) =>
  jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });

const login = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;
  const admin = await Admin.findOne({ email: email.toLowerCase() });

  if (!admin) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const isMatch = await admin.matchPassword(password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  return res.json({
    token: createToken(admin),
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
    },
  });
});

const me = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin.id).select('-password');
  if (!admin) {
    return res.status(404).json({ message: 'Admin not found.' });
  }

  return res.json(admin);
});

module.exports = { login, me };
