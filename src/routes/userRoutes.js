const express = require('express');
const router = express.Router();
const { createUser, getUser, getAllUsers, updateUser } = require('../controllers/userController');

router.get('/', getAllUsers);
router.post('/', createUser);
router.get('/:id', getUser);
router.put('/:id', updateUser);

module.exports = router;
