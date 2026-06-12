const express = require('express');
const cors =  require('cors');
const app = express();
const Port = 3002;

const corsOptions = {
    origin : 'http://localhost:3002/',
    methods: ['GET','POST'],
    allowedHeaders: ['content-type','Authorization']  
}

//middleware
app.use(cors(corsOptions))

app.get('/app',(req,res)=>{
    // res.setHeader('Content-Type', 'text/plain');
    res.send('Welcome to App')
})



app.listen(Port,()=>{
    console.log(`Server is running on ${Port}`)
});
