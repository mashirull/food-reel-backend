const userModel =  require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require("jsonwebtoken")

const newUserRegister = async (req, res) => {
    const {fullname , email, password}  =  req.body;
  
    
    const isUserAlreadyExist = await userModel.findOne({email})

    if(isUserAlreadyExist){
        return res.status(400).json({
            message : "Email already exists"
        })
    }

    const hashpassword = await bcrypt.hash(password , 10);

    const user  =  await userModel.create({
        fullname,
        email,
        password : hashpassword
    })




    const token =   jwt.sign({
        id : user._id
    }, process.env.JWT_SECRETE)

    res.cookie("token" , token)

    res.status(201).json({
        message : "User register successfull",
        user : {
            _id : user._id,
            email : user.email,
            fullname  : user.fullname
        }
    })

}

const userLogin =  async (req, res) => {
    const {email , password} =  req.body;

    const user =  await userModel.findOne({email});
    
    if(!user ){
        return res.status(400).json({
            message : "Invalid email or password"
        })
    }
    
    const isPasswordValid = bcrypt.compare(password, user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message : "Invalid email or password"
        })
    }

    const token =  jwt.sign({
        id : user._id
    }, process.env.JWT_SECRETE)

    res.cookie('token' , token)

    res.status(200).json({
        message : "User login successfull",
        user : {
            _id : user._id,
            email : user.email,
            fullname  : user.fullname
        }
    })

}

const userLogout = (req, res) => {
    res.clearCookie('token')
    res.status(200).json({
        message : "User logout successfully"
    })
}


module.exports = {
    newUserRegister,
    userLogin,
    userLogout
}