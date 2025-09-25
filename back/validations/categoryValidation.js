const Joi = require("joi");

const validateCategory = (data) => {
  const schema = Joi.object({
    categoryName: Joi.string().min(2).max(100).required().messages({
      'string.min': 'Kategoriya nomi kamida 2 ta belgidan iborat bo\'lishi kerak',
      'string.max': 'Kategoriya nomi 100 ta belgidan ko\'p bo\'lmasligi kerak',
      'any.required': 'Kategoriya nomi kiritilishi shart'
    }),
    description: Joi.string().max(500).optional().allow('').messages({
      'string.max': 'Tavsif 500 ta belgidan ko\'p bo\'lmasligi kerak'
    }),
    isActive: Joi.boolean().optional().messages({
      'boolean.base': 'Faollik holati true yoki false bo\'lishi kerak'
    })
  });

  return schema.validate(data);
};

module.exports = { validateCategory };