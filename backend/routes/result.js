const express = require('express');
const Result = require('../models/Result');
const router = express.Router();

router.post('/', async (req, res) => {
  const result = new Result(req.body);
  await result.save();
  res.json(result);
});

router.get('/:studentId', async (req, res) => {
  const results = await Result.find({ student: req.params.studentId }).populate('quiz');
  res.json(results);
});

module.exports = router;