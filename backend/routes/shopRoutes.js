const express=require('express')
const shopRouter=express.Router();
const {getShops} = require('../controllers/shopController');

shopRouter.get('/shops',getShops)

module.exports=shopRouter