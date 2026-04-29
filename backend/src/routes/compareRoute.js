const { Router } = require('express');
const { compare } = require('../controllers/compareController');

const router = Router();

router.post('/', compare);

module.exports = router;
