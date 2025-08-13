const express = require('express')
const router = express.Router()
const tracksController = require('../controllers/tracks')


router.post('/', tracksController.createTrack)
router.get('/', tracksController.allTracks)
router.get('/:id', tracksController.tracksDetails)
router.put('/:id', tracksController.updateTracks)
router.delete('/:id', tracksController.deleteTrack)

module.exports = router