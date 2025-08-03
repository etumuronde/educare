const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const classRoutes = require('./routes/classes');
const scheduleRoutes = require('./routes/schedule');
const quizRoutes = require('./routes/quiz');
const resultRoutes = require('./routes/result');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost/educare', { useNewUrlParser: true, useUnifiedTopology: true });

app.use('/api/classes', classRoutes);
app.use('/api/schedule', scheduleRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/results', resultRoutes);

app.listen(5000, () => console.log('Educare backend running on port 5000'));