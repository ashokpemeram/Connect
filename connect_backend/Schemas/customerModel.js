const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const customerSchema = mongoose.Schema({
     customerId: {
    type: String,
    unique: true,
    default: () =>
        `CUS${Math.floor(
            100000 + Math.random() * 900000
        )}`
    },
    networkId : {type:mongoose.Schema.Types.ObjectId, ref:"networks", required:true},
    customerName : {type:String, required:true},
    planId : {type:mongoose.Schema.Types.ObjectId, ref:"plans", required:true},
    mobile : {type:String},
    email: {type:String},
    password : {type:String},
    status: {type:String, default:"Active"}
})

customerSchema.pre("save",async function(next){
    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
})

const customerModel = mongoose.model("customers",customerSchema);
module.exports = customerModel;
