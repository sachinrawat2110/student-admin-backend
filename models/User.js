const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({firstName: String,lastName: String,gender: String,motherName: String,fatherName: String,
panNumber: String,aadhaarNumber: String,marriedStatus: String,role: String,email: {type: String,unique: true,},password: String,});

module.exports = mongoose.model('User', userSchema);