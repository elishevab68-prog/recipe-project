const Joi = require('joi');

const userValidationSchema = Joi.object({
    UserName: Joi.string().required(),
    Email: Joi.string().email().required(),
    Password: Joi.string().required(),
    role: Joi.string().valid('user', 'admin').default('user')
});

const loginValidationSchema = Joi.object({
    Email: Joi.string().email().required(),
    Password: Joi.string().required()
});

module.exports = {
    userValidationSchema,
    loginValidationSchema
};