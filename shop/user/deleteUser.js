const express = require('express');
const deleteUser = express();
const Port = 3003;
const mysql = require('mysql2');
const db = require('./connection/connection');


const logDateAndTime = (req,res,next) => {
    const currentDateTime = new Date().toLocaleString();
    console.log(`Request received at: ${currentDateTime} url: ${req.originalUrl}`); 
    next()
}


// const db = mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:'W7301@jqir#',
//     database:'Microservice'
// })

// db.connect((err)=>{
//     if(err)
//         {
//             console.log('Error connecting to MYSQL:',err.message)
//         }
//         else{
//             console.log('Connected to MYSQL database!');
//         }
// })

//registerd middilewaer

deleteUser.use(express.json());
deleteUser.use(logDateAndTime);

// deleteUser.put('/deleteUser:id',(req,res)=>{
//     const id = req.params.id;
//     const query = "DELETE FROM user WHERE id = ?"
//     db.query(query,[ id ], (err, result)=>{
//         if(err){
//             console.error("Error executing query:", err);
//       return res.status(500).json({ error: "Failed to delete data" });
//         }
//         if (result.affectedRows === 0) {
//             return res.status(404).json({ message: "Record not found" });
//           }
      
//           res.json({ message: "Data deleted successfully", affectedRows: result.affectedRows });
//     })
// })

deleteUser.listen(Port,()=>{
    console.log(`Server is listening on ${Port}`)
})
