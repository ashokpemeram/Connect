const proprietors = require("../Schemas/networkProprietorModel.js");
const customers = require("../Schemas/customerModel.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const Register = async (req,res) =>{
    const data = req.body;
    try{
        const existedUser = await proprietors.findOne({email: data.email});
        if(existedUser){
            return res.status(409).json({
                "Status":"Success",
                "Message":"You already have an account, So Please try to Login!!"
            })
        }
        const user = await proprietors.create(data);
        if(!user){
            return res.status(400).json({
                "Status":"Failure",
                "Message":"Error Occured!! Check the details once"
            })
        }
        return res.status(200).json({
            "Status":"Success",
            "Message":"Your Account has been created Successfully!!"
        })
    }
    catch(err){
        return res.status(500).json({
            "Status":"Failure",
            "Message":"Internal Server Error!!"
        });
    }
}

const Login = async(req,res) =>{
    const data = req.body;
    try{
        const user = await proprietors.findOne({email:data.email});
        if(!user){
            return res.status(409).json({
                "Status":"Failure",
                "Message":"User not found, Please register!!"
            })
        }
        const isMatch = await bcrypt.compare(data.password,user.password);
        if(!isMatch){
            return res.status(409).json({
                "Status":"Failure",
                "Message":"Incorrect Password!!"
            })
        }
        const token = jwt.sign(
            {
                id:user._id,
                email:user.email
            },
            process.env.JWT_SECRET_KEY,
            {expiresIn:'1d'});
        res.cookie("token",token,{httpOnly:true,sameSite:"strict"})
        return res.status(200).json({
            "Status":"Success",
            "Message":"Welcome"
        })
    }
    catch(err){
        return res.status(500).json({
            "Status":"Failure",
            "Message":`Internal Server Error!! ${err.message}`
        })
    }
}

const getCustomers = async(req, res) =>{
    try{
        const networkId = req.params.networkId;
        const customerList = await customers.find({networkId: networkId});
        if(!customerList){
            return res.status(404).json({
                "Status":"Failure",
                "Message":"No customers found for this Cable Network"
            })
        }
        return res.status(200).json({
            "Status":"Success",
            "Message":"Customers found for this Cable Network",
            "Data":customerList
        })
    }
    catch(err){
        return res.status(500).json({
            "Status":"Failure",
            "Message":`Internal Server Error!! ${err.message}`
        })
    }
}

const addCustomer = async(req,res)=>{
    const data = req.body;
    try{
        const existedUser = await customers.findOne({
            networkId : data.networkId,
            email: data.email
        });
        if(existedUser){
            return res.status(409).json({
                "Status":"Failure",
                "Message":"The Customer already have an account!!"
            })
        }
        const customer = await customers.create(data);
        if(!customer){
            return res.status(400).json({
                "Status":"Failure",
                "Message":"Error occured, Check the details!!"
            })
        }
        return res.status(201).json({
            "Status":"Success",
            "Message":"The Customer data is saved successfully!!"
        })
    }
    catch(err){
        return res.status(500).json({
            "Status":"Failure",
            "Message":`Internal Server Error!! ${err.message}`
        })
    }
}

const addCablePlan = async(req,res)=>{
    const data = req.body;
    const networkId = req.params.networkId;
    try{
        
    }
    catch(err){
        return res.status(500).json({
            "Status":"Failure",
            "Message":`Internal Server Error ${err.message}`
        })
    }
}

module.exports = {Register, Login, getCustomers, addCustomer}