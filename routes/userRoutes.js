const express = require('express');
const router = express.Router();

const { createUser, login } = require('../controllers/userController');
const { validate } = require('../middlewares/recipes.middleware'); 
const { loginValidationSchema } = require('../validations/userValidation');

router.post('/register', createUser);
router.post('/login', validate(loginValidationSchema, 'body'), login);

module.exports = router;