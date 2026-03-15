const joi = require('joi')

exports.ownerValidation = async(req, res, next)=>{
    const schema = joi.object({
        firstName: joi.string().pattern(/^[a-zA-Z]{3,}$/).required().messages({
        'any.required': 'First name is required',
        'string.empty': 'First name cannot be empty',
        'string.pattern.base': 'First name cannot contain digits, whitespace & must be min 3 letters'
        }),

        lastName: joi.string().pattern(/^[a-zA-Z]{3,}$/).required().messages({
        'any.required': 'Last name is required',
        'string.empty': 'Last name cannot be empty',
        'string.pattern.base': 'Last name cannot contain digits, whitespace & must be min 3 letters'
        }),

        email: joi.string().email().required().messages({
        'any.required': 'Email is required',
        'string.empty': 'Email cannot be empty',
        'string.email': 'Invalid Email Format'
        }),

         phoneNumber: joi.string().pattern(/^\d{11,15}$/).required().messages({
        'any.required': 'Phone number is required',
        'string.empty': 'Phone number cannot be empty',
        'string.pattern.base': 'Phone number can only contain digits and must be min of 11 and max of 15 digits'
        })
    })

    const {error} = schema.validate(req.body)

    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })  
    }
    next()
}