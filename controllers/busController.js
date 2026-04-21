const db = require("../../utilities/database")
const {handlError, handleSuccess} = require("../../utilities/response")


const addBuses = (request, response) => {
     const {seats} = request.body 
     console.log(seats)

     const updateQuery = ` 
      insert into bus( seats)
      values(?)     
     `
     db.query(updateQuery,[seats], (err,result) => {
         if(err){
            handlError(response,400,err.message)
            return 
         }

         handleSuccess(response,200,"bus added",request.insertId)
         
     })
     
}

const  getBuses = (request,response) => {
        const {seats} = request.params  
        
        const selectQuery = ` 
            select  * 
            from 
            bus  
            where 
            seats = ?
           
        ` 
        db.query(selectQuery,[seats],(err, result) => {
            if(err){
                handlError(response, 404, err.message)
                return  
            }
            handleSuccess(response,200,"get result sucess", result)
        })
}



module.exports = {
    addBuses, getBuses
}