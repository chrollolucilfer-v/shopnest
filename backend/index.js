const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv");
const connectDB = require("./config/db")
dotenv.config();
const userRoutes = require('./routes/authRoutes')
connectDB();



const app = express()
app.use(cors());

app.get("/", (req,res)=>{
    res.send("ShopNest backend is working");
})



app.use('api/auth', userRoutes)


const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})