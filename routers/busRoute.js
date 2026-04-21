const express = require("express") 
const route = express() 
const {getBuses,addBuses} = require("../controllers/busController")

route.post("/",addBuses)
route.get("/available/:seats",getBuses)

module.exports = route