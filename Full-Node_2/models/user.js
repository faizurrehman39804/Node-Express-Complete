// import mongoose from "mongoose";

// simple scema defune
// const userSchema = new mongoose.Schema({
//   username : String,
//   email : String,
//   password : String
// })

// best practice schema define 
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  }
});