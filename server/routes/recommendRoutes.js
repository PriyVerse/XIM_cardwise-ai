const express = require('express');
const { recommendCard } = require('../controllers/recommendController');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', auth, recommendCard);

module.exports = router;

