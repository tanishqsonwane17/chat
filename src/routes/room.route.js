const roomController = require('../controllers/room.controller')
const express  = require('express')

const router = express.Router()

router.post('/create-room', roomController.createRoom)
router.post('/join/:roomId', roomController.joinRoom)

module.exports = router