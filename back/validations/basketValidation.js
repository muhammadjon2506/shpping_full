const Joi = require("joi");

const validateBasket = (data) => {
  const schema = Joi.object({
    data_id: Joi.number().integer().positive().required().messages({
      'number.base': 'Mahsulot ID raqam bo\'lishi kerak',
      'number.integer': 'Mahsulot ID butun son bo\'lishi kerak',
      'number.positive': 'Mahsulot ID musbat son bo\'lishi kerak',
      'any.required': 'Mahsulot ID kiritilishi shart'
    }),
    user_id: Joi.number().integer().positive().required().messages({
      'number.base': 'Foydalanuvchi ID raqam bo\'lishi kerak',
      'number.integer': 'Foydalanuvchi ID butun son bo\'lishi kerak',
      'number.positive': 'Foydalanuvchi ID musbat son bo\'lishi kerak',
      'any.required': 'Foydalanuvchi ID kiritilishi shart'
    })
  });

  return schema.validate(data);
};

module.exports = { validateBasket};
