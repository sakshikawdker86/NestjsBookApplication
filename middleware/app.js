const express = require('express');
const app = express()
const PORT = 3001;


const logDateAndTime = (req,res,next) => {
    const currentDateTime = new Date().toLocaleString();
    console.log(`Request received at: ${currentDateTime} url: ${req.originalUrl}`); 
    next()
}

// Request Logger Middleware
const logger = (req,res,next)=>{
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next()
}

const authMiddleware = (req,res,next)=>{
    const isAuthenticated = true; // Replace with actual auth logic
    if (isAuthenticated) {
        next(); // User is authenticated, proceed
    } else {
        res.status(401).send('Unauthorized');
    }
}
// register middleware
app.use(express.json());
app.use(logDateAndTime);
app.use(logger);


// routes
app.get('/',(req,res)=>{
    res.send("Hello, world!");
})

app.get('/about',(req,res)=>{
    res.send("About Page");
})

app.get('/login',(req,res)=>{
    res.send("Login Page");
})

// Authntication middileware    

app.get('/dashboard',authMiddleware,(req,res)=>{
      res.send("welcome Dashboard");
    })

app.use((err,req,res,next)=>{
    console.log(err.stack);
    res.status(500).send('Something went wrong!');
})

app.use(express.static('public'));

app.use((req, res, next) => {
    req.customData = { key: 'value' };
    next();
});

app.get('/', (req, res) => {
    res.send(req.customData); // Access custom data
});


// server listening
app.listen(PORT,() => console.log("listening on port",PORT))

//middleware in node js with example
//middilewear examples