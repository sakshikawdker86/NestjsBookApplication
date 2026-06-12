const express = require('express');
const renameUser = express();
const Port = 3002;
const mysql = require('mysql2');
const db = require('./connection/connection');

//Middileware
const logDateAndTime = (req,res,next) => {
    const currentDateTime = new Date().toLocaleString();
    console.log(`Request received at: ${currentDateTime} url: ${req.originalUrl}`); 
    next()
}
renameUser.use((err,req,res,next)=>{
    console.log(err.stack);
    res.status(500).send('Something went wrong!');
})




// db.connect((err)=>{
//     if(err)
//         {
//             console.log('Error connecting to MYSQL:',err.message)
//         }
//         else{
//             console.log('Connected to MYSQL database!');
//         }
// })

//register middilewear

renameUser.use(express.json());
renameUser.use(logDateAndTime);
renameUser.use(express.static('public'));


// renameUser.put('/updateUser',(req,res)=>{
//     const {Name,Password,email} = req.body;
    
//     const values = [Name,Password,email];
//     const query = 'UPDATE user SET name=?, Password=?, email=? WHERE id=?';
//     db.query(query,values,(err,result)=>{
//         if(err){
//             console.error(err)
//            return  res.status(500).send("Error updating")
//         }
//         if(result.affectedRows === 0){ 
//            return  res.status(404).send("User does not exist")
//         }
//         res.status(200).send("User details updated successfully.")
//     })
// });


renameUser.listen(Port,()=>{
    console.log(`Server is Listening on localhost:${Port}`)
})