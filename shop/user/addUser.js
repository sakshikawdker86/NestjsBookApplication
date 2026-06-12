const express = require('express');
const addUser = express();
const Port = 3001;
const mysql = require('mysql2');
const db = require('./connection/connection')

addUser.use(express.json());



// const db = mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:'W7301@jqir#',
//     database:'Microservice'
// })

// db.connect((err)=>{
//     if(err)
//     {
//         console.log('Error connectiong to MYSQL:',err.message)
//     }
//     else{
//         console.log('Connected to MYSQL database!');
//     }
// }); 



// addUser.post('/addUser',(req,res)=>{
//     const {Name,Password,email} = req.body;
//     console.log(req.body)   
//     const query = "INSERT INTO user (Name,Password,email)  VALUES (?,?,?)";
//     const values = [Name,Password,email];

//     db.query(query,values,(err,result)=>{
//         if(err) {
//             res.status(500).json({error:err.message});
//         }if(result.affectedROws === 0)  {
//             return res.status(404).send("User not found");
//         }
//     });res.status(200).send("User details updated successfully");

// });

addUser.listen(Port,()=>{
    console.log(`Server is listening on localhost:${Port}`)
});