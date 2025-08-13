const Tracks = require('../models/tracks')
const { param } = require('../routes/tracksRoutes')

async function createTrack(req, res){
    console.log('You are in the create pet controller')
    try {
        console.log('Req.body is: ', req.body)
        const createdTracks = await Tracks.create(req.body)
        res.status(201).json(createTrack)
    } catch (err) {
        console.log(err)
        res.status(500).json({error: err.message})
    }
}

async function allTracks (req, res) {
    try {
            const allTracks = await Tracks.find()
            if (allTracks.length){
                res.status(200).json(allTracks)
            } else {
                res.sendStatus(204)
            }
        } catch (err){
            res.sendStatus(500).json({error : err.massage})
    }
}

async function tracksDetails (req, res) {
    try {
        const track = await Tracks.findById(req.params.id)
        if (track){
            res.status(200).json(track)
        } else {
            res.sendStatus(404)
        }
    } catch (err) {
        res.status(500).json({error: err.message})
    }
}

async function updateTracks (req , res) {
    const track = await Tracks.findByIdAndUpdate(req.params.id)
    try{
        if (track){
            res.status(200).json(track)
        }else {
            res.sendStatus(400)
        }
    }
    catch(err){
        res.status(500).json({error: err.massage})
    }
}

async function deleteTrack (req, res) {
    try{
        const track = await Tracks.findByIdAndDelete(req.params.id)
        if(track){
            res.status(200).json(track)
        }else {
            res.sendStatus(400)
        }
    }catch(err){
        res.status(500).json({error: err.massage})
    }



}


module.exports = {
    createTrack,
    allTracks,
    tracksDetails,
    updateTracks,
    deleteTrack
}