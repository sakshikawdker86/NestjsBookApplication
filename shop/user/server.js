const express = require('express');
const app = express();
const userRoutes = require('./routes/routes')
const Port = 3002;

// Middleware to parse JSON body
app.use(express.json());

app.use('/api',userRoutes)

app.listen(Port,()=>{
    console.log(`Server is listening on localhost:${Port}`)
});

// 