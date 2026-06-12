const express = require('express');
const app = express();
const Port = 3000;
// Authentication ke bad hi authorization hota hai 
// role based authorization jisme phle humne ek middilewaer 
//create kia jisme niche ek or middilewear hai jiske through data get kia 
//us data ko authorization function me dala sb shi h to humne frise line no 17 ko exexute kia 
// fir usme again line no 31 ko send kia 
// middilewear kya hota hai ?
//jb bhi hum server se client data pas krte hai to ise create krte hai
// ki client shi hai ya nhi jise data pas kre hai hum 
// jese role based route chaiye tb bnaya ki kis kis ko assess dena hai
//dusra tb ki server me multiple error handle krna hai bar bar n bnana pdega,
//ek middile wear se hojya kam
//dusra authentication ,authorization,cors
//cors me define hoga ki ek particular url pe konsa method apply hoga uske alwa dusra nhi headers kese set honge
//server kis time crash hua kyu hua kb tk chla in sbke liy bhi bnate h
//kyki agar server uda to hume pta nhi chlega kb kese kya hua

const authorization = (role) => {
    return (req,res,next) =>{
        const user = req.user; // Assuming `req.user` is set after authentication
        if (user && user.role === role) {
            next(); // User is authorized
        } else {
            res.status(403).json({ message: 'Access denied' }); // Unauthorized
        }
    }
}

app.use((req,res,next)=>{
    req.user = { id: 1, role: 'admin' }; // Example authenticated user
    next();
})

// routes of authorization
app.get('/admin',authorization('admin'),(req,res)=> {
    res.send("Hello I am admin")
})

//server pe response send krna
app.get('/user',authorization('user'),(req,res)=>{
    res.send("I am User")
})

//server chalu hora hai 3000 pe 

app.listen(Port,()=>{
   console.log(`Server is listening on ${Port}`)
})
