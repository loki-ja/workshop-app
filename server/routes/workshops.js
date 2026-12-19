const express = require('express');
const Workshop = require('../models/Workshop');
const router = express.Router();

const errMsg = (e) =>
  e.name === 'ValidationError' ? Object.values(e.errors).map((x) => x.message).join(', ') : e.message;

// Add workshop
router.post('/', async (req, res) => {
  try {
    const { name, trainer, date, seats } = req.body;
    if (!name || !trainer || !date || !seats)
      return res.status(400).json({ message: 'All fields are required' });
    const workshop = await Workshop.create({ name, trainer, date, seats });
    res.status(201).json({ message: 'Workshop created successfully', workshop });
  } catch (e) {
    res.status(400).json({ message: errMsg(e) });
  }
});

// Get all workshops
router.get('/', async (req, res) => {
  try {
    res.json(await Workshop.find().sort({ date: 1 }));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Register student
router.post('/:id/register', async (req, res) => {
  try {
    const { name, rollNo } = req.body;
    if (!name || !rollNo)
      return res.status(400).json({ message: 'Student name and roll number are required' });
    const workshop = await Workshop.findById(req.params.id);
    if (!workshop) return res.status(404).json({ message: 'Workshop not found' });
    if (workshop.students.length >= workshop.seats)
      return res.status(400).json({ message: 'No seats available for this workshop' });
    if (workshop.students.some((s) => s.rollNo.toLowerCase() === String(rollNo).trim().toLowerCase()))
      return res.status(400).json({ message: 'This roll number is already registered' });
    workshop.students.push({ name, rollNo });
    await workshop.save();
    res.status(201).json({ message: 'Student registered successfully', workshop });
  } catch (e) {
    res.status(400).json({ message: errMsg(e) });
  }
});

// Delete workshop
router.delete('/:id', async (req, res) => {
  try {
    const w = await Workshop.findByIdAndDelete(req.params.id);
    if (!w) return res.status(404).json({ message: 'Workshop not found' });
    res.json({ message: 'Workshop deleted successfully' });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

module.exports = router;
