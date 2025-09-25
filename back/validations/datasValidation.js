const Joi = require("joi");

const validateData = (data) => {
  const schema = Joi.object({
    image: Joi.string().uri().required().messages({
      'string.uri': 'Rasm URL formati noto\'g\'ri',
      'any.required': 'Rasm URL kiritilishi shart'
    }),
    like: Joi.boolean().required().messages({
      'any.required': 'Like maydoni kiritilishi shart'
    }),
    title: Joi.string().min(3).max(200).required().messages({
      'string.min': 'Sarlavha kamida 3 ta belgidan iborat bo\'lishi kerak',
      'string.max': 'Sarlavha 200 ta belgidan ko\'p bo\'lmasligi kerak',
      'any.required': 'Sarlavha kiritilishi shart'
    }),
    description: Joi.string().min(10).max(500).required().messages({
      'string.min': 'Tavsif kamida 10 ta belgidan iborat bo\'lishi kerak',
      'string.max': 'Tavsif 500 ta belgidan ko\'p bo\'lmasligi kerak',
      'any.required': 'Tavsif kiritilishi shart'
    }),
    starText: Joi.string().min(1).max(10).required().messages({
      'string.min': 'Yulduz matni kiritilishi shart',
      'string.max': 'Yulduz matni 10 ta belgidan ko\'p bo\'lmasligi kerak',
      'any.required': 'Yulduz matni kiritilishi shart'
    }),
    credit: Joi.string().min(1).max(50).required().messages({
      'string.min': 'Kredit matni kiritilishi shart',
      'string.max': 'Kredit matni 50 ta belgidan ko\'p bo\'lmasligi kerak',
      'any.required': 'Kredit matni kiritilishi shart'
    }),
    fakePrice: Joi.string().pattern(/^\d+$/).required().messages({
      'string.pattern.base': 'Eski narx faqat raqamlardan iborat bo\'lishi kerak',
      'any.required': 'Eski narx kiritilishi shart'
    }),
    price: Joi.string().pattern(/^\d+$/).required().messages({
      'string.pattern.base': 'Narx faqat raqamlardan iborat bo\'lishi kerak',
      'any.required': 'Narx kiritilishi shart'
    }),
    categoryId: Joi.number().integer().required().messages({
      'number.base': 'Kategoriya ID faqat raqam bo\'lishi kerak',
      'any.required': 'Kategoriya ID kiritilishi shart'
    }),
  });

  return schema.validate(data);
};

module.exports = { validateData };
