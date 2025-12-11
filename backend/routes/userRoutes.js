const express=require('express')
const userRouter=express.Router();

userRouter.get('/test',(req,res)=>{
    res.status(200).json({message:"east side is responsive"})
})

userRouter.get('/users',(req,res)=>{
    try{
        res.status(200).json([
            { "name": "Ava Thompson", "age": 24 },
            { "name": "Liam Carter", "age": 29 },
            { "name": "Mia Johnson", "age": 21 },
            { "name": "Noah Bennett", "age": 32 },
            { "name": "Sophia Reed", "age": 27 },
            { "name": "Ethan Brooks", "age": 30 },
            { "name": "Olivia Parker", "age": 22 },
            { "name": "James Mitchell", "age": 35 },
            { "name": "Emma Collins", "age": 26 },
            { "name": "Lucas Rivera", "age": 28 }
        ])
    }catch(err){
        res.status(400).json({message:`${err} error occured`})
    }
})
module.exports=userRouter