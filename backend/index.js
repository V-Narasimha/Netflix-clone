const express=require("express")
const cors=require("cors")
const app=express()
app.use(cors())
var uname="admin"
var pass="123"
app.use(express.urlencoded({extended:true}))
app.get("/login",function(req,res){
    console.log("login")
        if(req.query.username===uname && req.query.pass===pass)
        {
    res.send(true)
        }
else
    res.send(false)
})
app.listen(5000,()=>{
    console.log("server started...")
})
