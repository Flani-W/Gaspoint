const express=require('express')
const shopRouter=express.Router();
const {getShops} = require('../controllers/shopController');

shopRouter.get('/',getShops)

module.exports=shopRouter