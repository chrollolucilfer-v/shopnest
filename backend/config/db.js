// code to connect with mongodb

const mongoose = require('mongoose');

const connectDB = async () =>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected SUccessfully');
    }
    catch(error){
        console.error('MongoDB Connection failed', error.message);
        process.exit(1);
    }
}
module.exports = connectDB;