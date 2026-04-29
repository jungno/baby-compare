const { Router } = require('express');
const productsRoute = require('./productsRoute');
const compareRoute = require('./compareRoute');

const router = Router();

router.use('/products', productsRoute);
router.use('/compare', compareRoute);

module.exports = router;
