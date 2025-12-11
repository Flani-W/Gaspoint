require('dotenv').config();
const express=require('express');
const morgan=require('morgan');
const cors=require('cors')
const shopRoutes=require('./routes/shopRoutes')
const usersRoutes=require('./routes/userRoutes')

const app=express();
const PORT=process.eventNames.PORT||8000;

app.use(morgan('dev'))
app.use(cors())
app.use("/api",shopRoutes)
app.use("/api",usersRoutes)

app.listen(PORT,()=>{
    console.log(`server good & running on port:${PORT}`)
})