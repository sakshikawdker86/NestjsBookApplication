const express = require('express');
const app = express();
const mysql = require('mysql2');
const Port = 8080;

// const db = mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:'W7301@jqir#',
//     database:'USERLOGINS'
// })

// db.connect((err)=>{
//    if(err){
//     console.error('Error connecting to MySQL:', err.message);
//    }else{
//     console.log(`Connected to MySql `)
//    }
// });

app.use(express.json());





app.get('/User',(req,res) => {
    res.send('hello');
    
})
//  app.post('/addUsers',(req,res)=>{
//     const {username,email,Password} = req.body;
//     console.log(req.body);
//     const query = 'INSERT INTO data (username,email,Password) VALUES (?,?,?)';
//     const values = [username,email,Password];
//     db.query(query,values,(err,result)=>{
//         if (err) {
//             res.status(500).json({ error: err.message });
//         } if(result.affectedRows === 0) {
//             return   res.status(404).send("User not found");
//         }
//     });res.status(200).send("User details updated successfully.")
// })

app.listen(()=>{
    console.log(`Server is listening on http:localhost:${Port}`)
})
