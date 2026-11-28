const express = require('express');
const Enrollment = require('../models/Enrollment');

const router = express.Router();

router.post('/', async (req, res) => {
  const { name, email, phone, course, note } = req.body;

  if (!name || !email || !phone || !course) {
    return res.status(400).json({ message: 'Please fill all required fields' });
  }

  try {
    await Enrollment.create({ name, email, phone, course, note });
    res.status(201).json({ message: 'Enrollment received' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;