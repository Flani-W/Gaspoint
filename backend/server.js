require('dotenv').config();
const express=require('express');
const morgan=require('morgan');
const cors=require('cors')
const shopRoutes=require('./routes/shopRoutes')
const authRoutes=require('./routes/authRoutes')
const db=require('./config/db')

const app=express();
const PORT=process.eventNames.PORT||8000;

//middlewares
app.use(morgan('dev'))
app.use(cors())
app.use(express.json());

//routes
app.use("/api/shops",shopRoutes)
app.use("/api",authRoutes)

app.listen(PORT,async()=>{
    try{
    await db()
    console.log(`server good & running on port:${PORT}`)
    }catch(err){
        console.log(`${err}: has occured`)
    }
})