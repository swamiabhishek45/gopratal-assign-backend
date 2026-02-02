const express = require('express');
const router = express.Router();
const Requirement = require('../models/Requirement');

// @route   POST /api/requirements
// @desc    Create a new requirement
router.post('/', async (req, res) => {
    try {
        const requirement = new Requirement(req.body);
        const savedRequirement = await requirement.save();
        res.status(201).json({
            success: true,
            message: 'Requirement posted successfully',
            data: savedRequirement
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});
    
// @route   GET /api/requirements
// @desc    Get all requirements
router.get('/', async (req, res) => {
    try {
        const requirements = await Requirement.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            count: requirements.length,
            data: requirements
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   GET /api/requirements/category/:type
// @desc    Get requirements by hire type (planner, performer, crew)
router.get('/category/:type', async (req, res) => {
    try {
        const { type } = req.params;

        if (!['planner', 'performer', 'crew'].includes(type)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid category. Must be planner, performer, or crew'
            });
        }

        const requirements = await Requirement.find({ hireType: type }).sort({ createdAt: -1 });
        res.json({
            success: true,
            category: type,
            count: requirements.length,
            data: requirements
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   GET /api/requirements/:id
// @desc    Get single requirement by ID
router.get('/:id', async (req, res) => {
    try {
        const requirement = await Requirement.findById(req.params.id);

        if (!requirement) {
            return res.status(404).json({
                success: false,
                message: 'Requirement not found'
            });
        }

        res.json({
            success: true,
            data: requirement
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
