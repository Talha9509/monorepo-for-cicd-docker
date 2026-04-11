import express from 'express'
import {prismaClient} from '@repo/db/client'

const app=express()
const port=3001

app.get("/home",async (req ,res)=>{
    const a= await prismaClient.user.create({
        data:{
            name:"as",
            pass:"qw"
        }
    })
    if(!a){
        return res.status(401).json({message:"Unknown error"})
    }
    res.json({message:"Hi", a})
})

app.get("/backend",(req ,res)=>{
    const a=prismaClient.user.findMany()
    if(!a){
        return res.status(401).json({message:"Unknown error"})
    }
    res.json({ message:"Backend running", a})
})

app.listen(port,()=>{
    console.log("Running on "+port)
})