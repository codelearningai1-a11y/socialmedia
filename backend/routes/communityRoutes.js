const express = require('express');
const communityController = require('../controllers/communityController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, communityController.createCommunity);
router.get('/', communityController.listCommunities);
router.get('/:slug', communityController.getCommunity);
router.put('/:communityId', authMiddleware, communityController.updateCommunity);
router.post('/:communityId/join', authMiddleware, communityController.joinCommunity);
router.post('/:communityId/leave', authMiddleware, communityController.leaveCommunity);

module.exports = router;
