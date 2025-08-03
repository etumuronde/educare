const express = require('express');
const Schedule = require('../models/Schedule');
const router = express.Router();

router.get('/', async (req, res) => {
  const schedules = await Schedule.find().populate('class');
  res.json(schedules);
});

router.post('/', async (req, res) => {
  const sched = new Schedule(req.body);
  await sched.save();
  res.json(sched);
});

module.exports = router;