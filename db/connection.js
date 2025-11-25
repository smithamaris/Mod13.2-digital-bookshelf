const mongoose = require('mongoose')
const dotenv = require('dotenv')



const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("YAY, we are connected to out DB!");
        
    } catch (error) {
        console.log("Oh no, connectio to DB failed");
        
    }
}

module.exports = {connectDB}

