const mysql = require('mysql2');

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'W7301@jqir#',
    database:'Microservice'
})

db.connect((err)=>{
    if(err)
    {
        console.log('Error connectiong to MYSQL:',err.message)
    }
    else{
        console.log('Connected to MYSQL database!');
    }
}); 

module.exports = db;