const mongoose = require("mongoose");

const connectDB = async ()=>{
try {
    const connect = await mongoose.connect("mongodb+srv://sajidgit71_db_user:Depznev9a87Xe44v@cluster0.wuxpxlb.mongodb.net/post-managment");
    console.log(`mongodb connected ${connect.connection.host}`);
    
} catch (error) {
    console.log(error.message);
    
}
}

module.exports = connectDB