const mongoose  = require('mongoose')

const roomSchema = new mongoose.Schema({
   roomId:String,
   lat:{type:Number, required:true},
   lng:{type:Number, required:true},
   radius:{type:Number, required:true}
})

module.exports = mongoose.model('Room',roomSchema)