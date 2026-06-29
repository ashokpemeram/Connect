const customers = require("../Schemas/customerModel.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const loginCustomer = async (req,res)=>{
    const {identifier, password} = req.body;
    try{
        const existedCustomer = await customers.findOne({
            $or: [
        { email: identifier },
        { mobile: identifier },
        { customerId: identifier }
            ]
        })
        if(!existedCustomer){
            return res.status(404).json({
                "Status": "Failure",
                "Message": "Customer not found, Please contact your Operator/Proprietor!!"
            })
        }
        const isMatch = await bcrypt.compare(password, existedCustomer.password);
        if(!isMatch){
            return res.status(401).json({
                "Status":"Failure",
                "Message":"Password is Incorrect, Please try again!!"
            })
        }
        const token = jwt.sign(
            {
                customerId: existedCustomer.customerId,
                networkId: existedCustomer.networkId,
                customer: existedCustomer.customerName,
                role: "Customer"
            },
            process.env.JWT_SECRET_KEY,
            {expiresIn:'1d'}
        )
        res.cookie("token",token,{samesite:"strict",httpOnly:true})
        return res.status(200).json({
            "Status":"Success",
            "Message":"Login Successful, Welcome to Connect!!"
        })
    }
    catch(err){
        return res.status(500).json({
            "Status": "Failure",
            "Message": `Internal Server Error ${err.message}`
        })
    }
}

module.exports = {loginCustomer};