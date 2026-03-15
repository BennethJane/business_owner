// const { where } = require('sequelize');
const businessOwner = require('../models/businessowner')
const storeOwner = require('../models/storeOwner');

exports.createOwner = async(req, res)=>{
    try {
        const {firstName, lastName, email, phoneNumber} = req.body

        const owner = await businessOwner.create({
            firstName:req.body.firstName, 
            lastName: req.body.lastName,
            email: req.body.email,
            phoneNumber:req.body.phoneNumber
        })

        res.status(201).json({
            message: 'Owner created successfully',
            owner
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getBusinessOwner = async(req,res)=>{
    try {
        const {id} = req.params
        const getOwner = await businessOwner.findByPk(id, {include: {model: storeOwner, as: 'store',
             attributes: ['storeName', 'storeCategory', 'location', 'phoneNumber']}, 
             attributes: ['firstName', 'lastName', 'email', 'phoneNumber']})

        if(!getOwner){
            return res.status(404).json({
                message: 'User not found'
            })
        }

        res.status(200).json({
            message: 'owner details retrieved successfully',
            getOwner
        })

        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getAllBusinessOwner = async(req,res)=>{
    try {
        const getAllOwners = await businessOwner.findAll({include: {model: storeOwner, as: 'store',
             attributes: ['storeName', 'storeCategory', 'location', 'phoneNumber']}, 
             attributes: ['firstName', 'lastName', 'email', 'phoneNumber']})

        res.status(200).json({
            message: "All  details retrieved successfully",
            getAllOwners
        })

        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.updateBusinessOwner = async(req,res)=>{
    try {
        const {id} = req.params
        const {firstName, lastName, email, phoneNumber} = req.body
        const updateOwner = await businessOwner.update({firstName,
        lastName,
        email,
        phoneNumber},
        {where: {id}}
        )

        if(!updateOwner){
            return res.status(404).json({
                message: 'User not found'
            })
        }

        res.status(200).json({
            message: 'owner details updated successfully'
        })

        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.deleteBusinessOwner = async(req,res)=>{
    try {
        const {id} = req.params
        const deleteOwner = await businessOwner.destroy({where: {id}})

        res.status(200).json({
            message: "Owner's profile deleted successfully"
        })

        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

