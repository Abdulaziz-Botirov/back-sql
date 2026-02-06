const Joi = require('joi');

const validateCar = (car) => {
    const schema = Joi.object({
        brand: Joi.string().min(2).max(50).required().messages({}),
        model: Joi.string().min(1).max(50).required().messages({}),
        year: Joi.number().integer().min(1900).max(new Date().getFullYear()).required().messages({}),
        price: Joi.number().min(0).required().messages({})
    });

    return schema.validate(car);
};

module.exports = { validateCar }; 