const mongoose=require('mongoose')


 async function db(){
     mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error(err));
}
db()
module.exports=db

