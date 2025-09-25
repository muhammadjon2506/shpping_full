const Joi = require("joi");

const validateSlide = (data) => {
  const schema = Joi.object({
    image: Joi.string().uri().required().messages({
      'string.uri': 'Rasm URL formati noto\'g\'ri',
      'any.required': 'Rasm URL kiritilishi shart'
    })
  });

  return schema.validate(data);
};

module.exports = { validateSlide };