const Joi = require('joi');

const validateCustomer = (Customer) => {
    const schema = Joi.object({
        name: Joi.string().min(3).max(50).required().messages({}),
        email: Joi.string().email().required().messages({}),
        address: Joi.string().min(5).required().messages({ })
    });

    return schema.validate(Customer);
};

module.exports = { validateCustomer };