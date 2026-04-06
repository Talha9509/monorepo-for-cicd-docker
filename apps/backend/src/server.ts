import express from 'express'

const app=express()
const port=3001

app.get("/home",(req ,res)=>{
    res.json({message:"Hi"})
})

app.get("/backend",(req ,res)=>{
    res.json({ message:"Backend running"})
})

app.listen(port,()=>{
    console.log("Running on "+port)
})