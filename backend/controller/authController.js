const User = require('../model/User');

// Register a new user
const registerUser = async (req, res)=>{
    const { name, email, password} = req.body;
    try{
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: 'User Already exists'});
            
        }
        const newUser = new User({name, email, password});
        await newUser.save();
        res.status(201).json({message: 'User Registered Successfully'});

    }catch(error){
        res.status(500).json({message:'Servver Error'});
    }
    
    


}