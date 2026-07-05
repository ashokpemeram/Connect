const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db.js");
const proprietorRoutes = require("./routes/proprietorRoutes.js");
const customerRoutes = require("./routes/customerRoutes.js");
const adminRoutes = require("./routes/adminRoutes.js");


dotenv.config();
const app = express();
app.use(express.json())
const PORT = process.env.PORT||5000;

connectDB(process.env.MONGO_URL);
app.use("/api/proprietor",proprietorRoutes);
app.use("/api/customer",customerRoutes);
app.use("/api/admin",adminRoutes);


app.listen(PORT,(err)=>{
    if(err){
        console.log("Failed to start server. Please try again",err);
        process.exit(1);
    }else{
        console.log(`Server is running in PORT ${PORT}`);
    }
})