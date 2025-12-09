const mongoose = require("mongoose")

const dataBaseCone = async () => {
    mongoose.connect(process.env.MONGO_URL)
        .then(() => {
            console.log("data base connected");
        }).catch(() => {
            console.log("data base not connected");
        })

}


module.exports = dataBaseCone