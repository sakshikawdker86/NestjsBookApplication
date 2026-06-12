const express = require('express');
const app = express();
const Port = 30011;
const mysql = require('mysql2');


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'W7301@jqir#',
    database: 'USERLOGINS'
})
db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err.message);
    } else {
        console.log('Connected to MySQL database!');
    }
});

// Middleware
app.use(express.json());

//Middleware
const authorization = (role) =>{
    return(req,res,next)=>{
        const user = req.user;
        if(user && user.role === role)
        {
            next();
        
    }
    else{
          res.status(403).json({ message: 'Access denied' }); // Unauthorized
    }
}
}

//Middleware

function roleAuthorization(requiredRole){
    return(req,res,next)=>{
        const query = "SELECT role FROM data";
        db.query(query,(err,result)=>{
            if (err) {
                console.error(err);
                return res.status(500).send("Database error");
              }
        
              if (result.length === 0) {
                return res.status(404).send("User not found");
              }
    
              const userRole = result[0].role;
              if (userRole !== requiredRole) {
                return res.status(403).send("Access denied: insufficient permissions");
              }
              next(); // Proceed to the next middleware/route handler
        })
    }
   
}

// app.get('/f',(req,res)=>{
//         let role = 'SELECT role FROM data' ;
//     db.query(role,(err,results)=>{
//           if (err) {
//             res.status(500).json({ error: err.message });
//             return;
//         }
//        res.json(results) 
//     })
// })

//Route Path 
app.get('/user',(req,res)=>{
    const query = 'SELECT * FROM data';

    
    db.query(query, (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results);
    });
   
});

app.post('/userAdd',(req,res)=>{
    const {username,email,role,Password} = req.body;
    console.log(req.body);
    const query = "INSERT INTO data (username, email,role, Password) VALUES (?, ?, ?, ?)"
    const values = [username,email,role,Password];

    db.query(query, values , (err,result)=>{
        if (err) {
            res.status(500).json({ error: err.message });
        } if(result.affectedRows === 0) {
            return   res.status(404).send("User not found");
        }
    });res.status(200).send("User details updated successfully.")


});

//ADMIN Route
// app.get('/Admin',authorization('admin'),(req,res)=>{
//     res.send("I am ADMIN");
// });
// Protected route example
app.get("/us", roleAuthorization("user"), (req, res) => {
    console.log('f')
    res.send("Welcome, admin!");
   
  })
//USER Route



app.listen(Port,()=>{
   console.log(`Server is listening on ${Port}`)
})
