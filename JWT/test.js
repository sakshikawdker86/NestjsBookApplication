const express = require('express');
const test = express();
const Port = 3001;
const path = require('path');
const bodyParser = require('body-parser');
const jwt = require("jsonwebtoken");


const SECRET_KEY = "fkkjgrejogjojgo";

test.use(bodyParser.urlencoded({ extended: true }));
test.use(bodyParser.json());

test.get('/tests',(req,res)=>{
     res.send(`hello`);
})

//dummy databse
const users = [
  { username: "sakshi", password: "12345", role: "user" },
];
//Middilwear
function authenticateToken(req,res,next){
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Extract token from "Bearer <token>"

  if (!token) {
    return res.status(401).json({ error: "Token is required" });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token" });
    }
    req.user = user; // Attach decoded token data to the request
    next();
  });
}

// Serve static files (like HTML) from a directory
test.use(express.static(path.join(__dirname, 'public')));

// Define routes
test.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});



test.post('/submit',(req,res)=>{
    const {name,Password} = req.body;
    console.log(`Name: ${name}, Password: ${Password}`);
   
    // Find the user
  const user = users.find((u) => u.username === name && u.password === Password);
  console.log(user)
  
 
  // //Generate JWT token
  const token = jwt.sign(
    { username: user.username, role: user.role },
    SECRET_KEY,
    { expiresIn: "1h" } // Token valid for 1 hour
  )
  console.log(token)

  res.json({ message: "Login successful", token });


});


test.get('/auth',authenticateToken,(req,res)=>{
      res.send(`Hello auth user`)
})




test.listen(Port,()=>{
    console.log(`Server is listening on localhost:${Port}`)
})
