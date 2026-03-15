const businessOwner = require('../models/businessowner');
const storeOwner = require('../models/storeOwner');

// 1. Create a new store
exports.createStore = async (req, res) => {
    try {
        const { storeId, storeName, storeCategory, location, phoneNumber } = req.body;

        const store = await storeOwner.create({
            storeId,
            storeName,
            storeCategory,
            location,
            phoneNumber
        });

        res.status(201).json({
            message: 'Store created successfully',
            store
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getStoreOwner = async (req, res) => {
    try {
        const { id } = req.params;
        const getStore = await storeOwner.findByPk(id, {
            include: {
                model: businessOwner,
                as: 'owner',
                attributes: ['firstName', 'lastName', 'email', 'phoneNumber']
            },
            attributes: ['storeName', 'storeCategory', 'location', 'phoneNumber']
        });

        if (!getStore) {
            return res.status(404).json({ message: 'Store not found' });
        }

        res.status(200).json({
            message: 'Store details retrieved successfully',
            getStore
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getAllStoreOwner = async (req, res) => {
    try {
        const getAllStores = await storeOwner.findAll({
            include: {
                model: businessOwner,
                as: 'owner',
                attributes: ['firstName', 'lastName', 'email', 'phoneNumber']
            },
            attributes: ['storeName', 'storeCategory', 'location', 'phoneNumber']
        });

        res.status(200).json({
            message: "All stores retrieved successfully",
            getAllStores
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

exports.updateStoreOwner = async (req, res) => {
    try {
        const { id } = req.params;
        const { storeId, storeName, storeCategory, location, phoneNumber } = req.body;

        const [updatedRows] = await storeOwner.update({
            storeId,
            storeName,
            storeCategory,
            location,
            phoneNumber
        }, { where: { id } });

        if (updatedRows === 0) {
            return res.status(404).json({ message: 'Store not found or no changes made' });
        }

        res.status(200).json({ message: 'Store updated successfully' });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.deleteStoreOwner = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await storeOwner.destroy({ where: { id } });

        if (!deleted) {
            return res.status(404).json({ message: 'Store not found' });
        }

        res.status(200).json({ message: "Store deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
}



















