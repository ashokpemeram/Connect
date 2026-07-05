const mongoose = require("mongoose");


// const connectDB = (uri)=>{
//     mongoose.connect(uri)
// .then(()=>{
//     console.log("DB Connected");
// })
// .catch((err)=>{
//     console.log("DB Connection Failed",err);
// })
// }

const connectDB = async (uri) =>{
   try{
        await mongoose.connect(uri);
        console.log("Database Connected Successfully");
   }catch (err){
        console.log("Failed to Connect DB. Please Try Again",err);
   }
}

module.exports = connectDB;