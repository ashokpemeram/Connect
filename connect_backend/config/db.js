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
        console.log("DB Connected Successfully");
   }catch (err){
        console.log("Failed to Connect DB",err);
   }
}

module.exports = connectDB;