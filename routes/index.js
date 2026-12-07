var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.cookie('greeting', 'Hi from Explosive!').render('index', { 
    title: 'Explosive 2026' 
  });
});

module.exports = router;