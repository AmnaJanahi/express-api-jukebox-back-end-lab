const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cors = require('cors')
const logger = require('morgan')

const tracksRoutes = require('./routes/tracksRoutes')

dotenv.config()
const app = express()

mongoose.connect(process.env.DB_URI)
mongoose.connection.on('connected', ()=>{
    console.log('conected to mongoDB')
})

app.use(cors())
app.use(express.json({origin: 'http://localhost:5173'}))
app.use(logger('dev'))
app.use('/tracks', tracksRoutes)

app.listen(3000, () => {
    console.log('App is listening!')
})
