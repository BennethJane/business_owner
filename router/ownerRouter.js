const router = require('express').Router()
const { createOwner, getBusinessOwner, getAllBusinessOwner, updateBusinessOwner, deleteBusinessOwner } = require('../controller/ownerController')
const {ownerValidation} = require('../middleware/ownerValidator')


router.post('/owner', ownerValidation, createOwner);
router.get('/owner/:id', getBusinessOwner);
router.get('/owners', getAllBusinessOwner);
router.put('/owner/:id', ownerValidation, updateBusinessOwner);
router.delete('/owner/:id', deleteBusinessOwner)

module.exports = router