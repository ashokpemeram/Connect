const customers = require("../Schemas/customerModel.js");

const getCustomers = async(req,res)=>{
    const page = req.params.page;
    const limit = req.params.limit;
    try{
        const skip = (page-1)*limit;

        const totalCustomersCount = await customers.countDocuments();

        const totalCustomers = await customers
        .find()
        .populate("networkId","networkName,ownerName")
        .skip(skip)
        .limit(limit)

        if(totalCustomersCount<1){
            return res.status(404).json({
                "Status":"Failure",
                "Message":"There are no Customers Available!!"
            })
        }

        return res.status(200).json({
            "Status":"Success",
            "Message":"The Customers are fetched successfully",
            "data":totalCustomers,
            "Pagination":{
                "totalCustomersCount": totalCustomersCount,
                "totalPages": Math.ceil(totalCustomersCount/limit),
                "currentPage": page,
                "pageSize":limit
            }
        })
    }
    catch(err){
        return res.status(500).json({
            "Status":"Failure",
            "Message":`Internal Server Error, ${err.Message}`
        })
    }
}

module.exports = {getCustomers}