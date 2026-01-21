const dotenv = require('dotenv').config()
const connectToDb = require('./src/db/db')
connectToDb()
const http = require('http')
const express = require('express')
const roomRoutes = require('./src/routes/room.route')
const app = express()
app.use(express.json())

app.use('/room',roomRoutes)
const server = http.createServer(app)

server.listen(3000,()=>{
    console.log('server is listening in port ', 3000)
})
