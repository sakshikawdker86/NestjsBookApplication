const express = require('express');
const app = express();
const Port = '3000';


// app.get('/getUser',(req,res)=>{
//     res.send('Hello user');
// })


app.listen(Port,()=>{
    console.log(`server is running on http:localhost:${Port}`);
})