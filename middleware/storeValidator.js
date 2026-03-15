const joi = require('joi');

exports.storeValidation = async(req, res, next) => {
    const schema = joi.object({
        storeId: joi.string().pattern(/^[0-9a-fA-F-]{36}$/).required().messages({
            'any.required': 'storeId is required',
            'string.empty': 'storeId cannot be empty',
            'string.pattern.base': 'StoreId must be exactly 36 characters (UUID format)'
        }),

        storeName: joi.string().required().messages({
            'any.required': 'store name is required',
            'string.empty': 'Store name cannot be empty',
        }),

        storeCategory: joi.string().required().messages({
            'any.required': 'store category is required',
            'string.empty': 'Store category cannot be empty',
        }),

        location: joi.string().min(8).required().messages({
            'any.required': 'location is required',
            'string.empty': 'location cannot be empty',
            'string.min': 'location must be min 8 characters'
        }),

        phoneNumber: joi.string().pattern(/^\d{11,15}$/).required().messages({
            'any.required': 'Phone number is required',
            'string.empty': 'Phone number cannot be empty',
            'string.pattern.base': 'Phone number must be between 11 and 15 digits'
        })
    });

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }
    next();
};