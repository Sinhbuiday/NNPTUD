const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller');

// ==================== USER ROUTES ====================

// Get all users (with optional username query filter)
router.get('/users', controller.getAllUsers);

// Get user by ID
router.get('/users/:id', controller.getUserById);

// Create user
router.post('/users', controller.createUser);

// Update user
router.put('/users/:id', controller.updateUser);

// Delete user (soft delete)
router.delete('/users/:id', controller.deleteUser);

// Enable user (set status to true)
router.post('/users/enable', controller.enableUser);

// Disable user (set status to false)
router.post('/users/disable', controller.disableUser);

// ==================== ROLE ROUTES ====================

// Get all roles
router.get('/roles', controller.getAllRoles);

// Get role by ID
router.get('/roles/:id', controller.getRoleById);

// Create role
router.post('/roles', controller.createRole);

// Delete role (soft delete)
router.delete('/roles/:id', controller.deleteRole);

// Get all users by role ID
router.get('/roles/:roleId/users', controller.getUsersByRoleId);

module.exports = router;
