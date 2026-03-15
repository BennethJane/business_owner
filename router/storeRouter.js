const express = require('express');
const router = express.Router();
const { createStore, getStoreOwner, getAllStoreOwner, updateStoreOwner, deleteStoreOwner } = require('../controller/storeController');
const { storeValidation } = require('../middleware/storeValidator');

router.post('/store', storeValidation, createStore);
router.get('/store/:id', getStoreOwner);
router.get('/stores', getAllStoreOwner);
router.put('/stores/:id', storeValidation, updateStoreOwner);
router.delete('/stores/:id', deleteStoreOwner);

module.exports = router;



























// const { createStore, getStoreOwner, getAllStoreOwner, updateStoreOwner, deleteStoreOwner } = require('../controller/storeController');
// const {storeValidation} = require('../middleware/storeValidator')
// const router = require('express').Router()

// router.post('/store', storeValidation, createStore)
// router.get('/store/:id', getStoreOwner)
// router.get('/stores', getAllStoreOwner)
// router.put('/store/:id', storeValidation, updateStoreOwner)
// router.delete('/store/:id', deleteStoreOwner)

// module.exports = router

