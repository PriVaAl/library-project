const router = require('express').Router();

router.get('/', (req, res) => {
  // #swagger.tags=['Hello World']
  res.send('Hello World - Library API');
});

router.use('/books', require('./books'));
router.use('/authors', require('./authors'));
router.use('/api-docs', require('./swagger'));
router.use('/auth', require('./auth'));

module.exports = router;