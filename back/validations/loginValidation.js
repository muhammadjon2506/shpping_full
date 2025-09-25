const Joi = require("joi");

const validateLogin = (login) => {
  const schema = Joi.object({
    email: Joi.string().email().required().messages({
      'string.email': 'Email formati noto\'g\'ri',
      'any.required': 'Email kiritilishi shart'
    }),
    password: Joi.string().min(6).required().messages({
      'string.min': 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak',
      'any.required': 'Parol kiritilishi shart'
    }),
    name: Joi.string().min(2).max(50).required().messages({
      'string.min': 'Ism kamida 2 ta belgidan iborat bo\'lishi kerak',
      'string.max': 'Ism 50 ta belgidan ko\'p bo\'lmasligi kerak',
      'any.required': 'Ism kiritilishi shart'
    }),
    lastName: Joi.string().min(2).max(50).required().messages({
      'string.min': 'Familiya kamida 2 ta belgidan iborat bo\'lishi kerak',
      'string.max': 'Familiya 50 ta belgidan ko\'p bo\'lmasligi kerak',
      'any.required': 'Familiya kiritilishi shart'
    }),
  });

  return schema.validate(login);
};

module.exports = { validateLogin };
