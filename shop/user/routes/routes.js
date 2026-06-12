const express = require('express');
const router = express.Router();
const connection = require('../connection/connection')

router.get('/users', (req, res) => {
  res.send('List of users');
});

router.post('/users', (req, res) => {
  res.send('Create a new user');
});

router.post('/addUser',(req,res)=>{
    const {Name,Password,email} = req.body;
    console.log(req.body)   
    const query = "INSERT INTO user (Name,Password,email)  VALUES (?,?,?)";
    const values = [Name,Password,email];

    connection.query(query,values,(err,result)=>{
        if(err) {
            res.status(500).json({error:err.message});
        }if(result.affectedROws === 0)  {
            return res.status(404).send("User not found");
        }
    });res.status(200).send("User details updated successfully");

});

router.put('/deleteUser:id',(req,res)=>{
  const id = req.params.id;
  const query = "DELETE FROM user WHERE id = ?"
  connection.query(query,[ id ], (err, result)=>{
      if(err){
          console.error("Error executing query:", err);
    return res.status(500).json({ error: "Failed to delete data" });
      }
      if (result.affectedRows === 0) {
          return res.status(404).json({ message: "Record not found" });
        }
    
        res.json({ message: "Data deleted successfully", affectedRows: result.affectedRows });
  })
})

router.put('/updateUser',(req,res)=>{
  const {Name,Password,email} = req.body;
  
  const values = [Name,Password,email];
  const query = 'UPDATE user SET name=?, Password=?, email=? WHERE id=?';
  connection.query(query,values,(err,result)=>{
      if(err){
          console.error(err)
         return  res.status(500).send("Error updating")
      }
      if(result.affectedRows === 0){ 
         return  res.status(404).send("User does not exist")
      }
      res.status(200).send("User details updated successfully.")
  })
});

router.get('/getUser',(req,res)=>{
  res.send('Hello user');
})

router.post('/test',(req,res)=>{
    const {id, Name, choice } = req.body;
  
   const query = `SELECT * FROM user WHERE id = ? AND Name = ? `;
   const values = [id,Name];
   connection.query(query,values,(err,result)=>{
   
        if(err)
        {
          return  res.status(500).send("Error updating")
        }
        if(!result)
        {
          return res.status(400).send("Not Found")
        }
        if(result){
          let query = "INSERT INTO Orders (Name,Details) VALUES (?,?)";
          connection.query(query,[Name,choice],(err,result)=>{
            if(err){
              console.error(err)
             return  res.status(500).send("Error updating")
          }
          if(result.affectedRows === 0){ 
             return  res.status(404).send("User does not exist")
          }
          res.status(200).send("User details updated successfully.")

          })
        }

   })
    
  

})

module.exports = router;
