const express = require('express');
const Quiz = require('../models/Quiz');
const router = express.Router();

router.get('/:classId', async (req, res) => {
  const quizzes = await Quiz.find({ class: req.params.classId });
  res.json(quizzes);
});

router.get('/one/:quizId', async (req, res) => {
  const quiz = await Quiz.findById(req.params.quizId);
  res.json(quiz);
});

router.post('/', async (req, res) => {
  const quiz = new Quiz(req.body);
  await quiz.save();
  res.json(quiz);
});

module.exports = router;