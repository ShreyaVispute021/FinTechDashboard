const Joi = require("joi");

const transactionSchema = Joi.object({
    amount: Joi.number().positive().required(),
    type: Joi.string().valid("income", "expense").required(),
    category: Joi.string().required(),
    date: Joi.date().optional(),
    description: Joi.string().optional()
});

const userSchema = Joi.object({
    username: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid("viewer", "analyst", "admin").optional()
});

module.exports = { transactionSchema, userSchema };