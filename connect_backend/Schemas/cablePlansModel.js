const mongoose = require("mongoose")

const plansSchema = new mongoose.Schema({
    planId: {
    type: String,
    unique: true,
    default: () =>
        `ARP${Math.floor(
            100000 + Math.random() * 900000
        )}`
    },
    networkId: {type:mongoose.Schema.Types.ObjectId, ref:"networks", required:true },
    name:{type:String},
    price: {type:Number},
    duration: {type:Number}, //In months
    services: {type:[String]}
})

const plansModel = mongoose.model("plans", plansSchema);
module.exports = plansModel;