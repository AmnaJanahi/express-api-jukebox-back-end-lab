const {Schema, model} = require('mongoose')

const tracksSchema = new Schema({
    title : {
        type: String,
        reqired: true
    },
    artist: {
        type: String,
        reqired: true
    }

})

const Tracks = model('Tracks', tracksSchema)

module.exports = Tracks