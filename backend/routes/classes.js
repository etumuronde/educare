const express = require('express');
const Class = require('../models/Class');
const router = express.Router();

router.get('/', async (req, res) => {
  const classes = await Class.find().populate('teacher');
  res.json(classes);
});

router.get('/:id', async (req, res) => {
  const classObj = await Class.findById(req.params.id).populate('teacher');
  res.json(classObj);
});

router.post('/', async (req, res) => {
  const classObj = new Class(req.body);
  await classObj.save();
  res.json(classObj);
});

router.put('/:id/streaming', async (req, res) => {
  const { type, url } = req.body;
  const updated = await Class.findByIdAndUpdate(req.params.id, { streaming: { type, url } }, { new: true });
  res.json(updated);
});

module.exports = router;