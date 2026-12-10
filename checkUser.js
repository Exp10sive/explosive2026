var mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/explosive2026');
var User = require('./models/user').User;

async function run() {
  var first_user = new User({
    username: 'Vasya',
    password: 'qwerty'
  });

  await first_user.save();
  console.log('Пользователь сохранён');
  await mongoose.disconnect();
}

run();