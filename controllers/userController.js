const db = require("../../utilities/database")
const {handlError, handleSuccess} = require("../../utilities/response") 

const adduser = (request,response) => {
     const userDetails = request.body 
     const {name,email} = userDetails 
     
     const updateQuery = ` 
          insert into users (name,email) 
          values(?,?)
     `
     db.query(updateQuery,[name, email], (err, result) => {
          if(err){
            handlError(response,400,err.message)
            return 
          }
          console.log("result", result)

          handleSuccess(response, 200, "user added",result.insertId)
     })
    
}

const getAllUser = (request,response) => {
      const selectQuery = ` 
        select * 
        from 
        users
      ` 
      db.query(selectQuery, (err,result) => { 
        if(err){
            handlError(response,err.message)
            return 
        } 
        handleSuccess(response, 200, "get all users", result )
        
      })
}

module.exports = {
  adduser,
  getAllUser
}
