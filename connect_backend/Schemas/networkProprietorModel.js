const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const networkSchema = mongoose.Schema({
    networkName: {type:String, required:true},
    ownerName: {type:String, required:true},
    email: {type:String, required:true, unique:true,lowercase:true, trim:true},
    mobile: {type:Number, unique:true},
    password: {type:String, required:true}
})

networkSchema.pre("save",async function(next){
    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
})

const network = mongoose.model("networks",networkSchema);
module.exports = network;