//lets create an httop server  
import express from 'express'
const app=express()
const port=3000
app.get('/',(req,res)=>{
    res.send("You have created a http server sucessfully")
})  
app.get('/facebook',(req,res)=>{
    res.send("facebook is running")
})   
app.get('/instagram',(req,res)=>{ 
    res.send("hello neaga")

}) 
app.get('/login',(req,res)=>{
    res.send('<h1>Login with email address</h1>')
}) 
app.get('/logout',(req,res)=>{
    res.send('<h1> please logout</h1>') 
}) 
app.get('/jokes',(req,res)=>{
    const jokes=[ 
        { 
            id:1,
            title:'heheha',
            content:'johny johny hehea'

        },
        {
            id:2,
            title:"don",
            content:"eating sugar"
        } ,
        {
            id:3,
            title:"ohk",
            content:"no no "
        }
    
    ] 
    res.send(jokes)
})
app.listen(port,()=>{  
    console.log(`Server is listening and working continuosly on port ${port}`)


})   

  