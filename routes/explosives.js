var express = require('express');
var router = express.Router();
var Explosive = require('../models/explosive').Explosive;
var checkAuth = require('../middlewares/checkAuth');

/* GET explosives listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор для маршрутов, начинающихся с /explosives');
});

/* Страница конкретного взрывчатого вещества */
router.get('/:nick', checkAuth, async function(req, res, next) {
  try {
    var items = await Explosive.find({ nick: req.params.nick });
    
    if (!items.length) {
      return next(new Error("Нет такого элемента в базе Explosive"));
    }

    var item = items[0];
    
    res.render('explosive', {
      title: item.title,
      picture: item.avatar,
      desc: item.desc
    });
  } catch (err) {
    next(err);
  }
});


module.exports = router;