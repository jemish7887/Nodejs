//lets create an httop server  
import express from 'express'
const app=express()
const port=3000
app.get('/',(req,res)=>{
    res.send("You have created a http server sucessfully")
}) 
app.listen(port,()=>{  
    console.log(`Server is listening and working continuosly on port ${port}`)


}) 
