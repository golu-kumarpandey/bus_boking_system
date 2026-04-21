const express = require("express") 
const db = require("../utilities/database") 
const userRouter = require("./routers/userRoute")
const busRouter = require("./routers/busRoute")

const app = express() 
app.use(express.json())

app.use("/user", userRouter)
app.use("/bus",busRouter)

app.listen(3001, () => {
     console.log("bus booking server start")
})



