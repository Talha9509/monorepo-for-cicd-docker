"use client"
import {useEffect, useRef, useState} from 'react'
export default function page  ()  {
    const inputRef=useRef(null)
    const wsRef=useRef<WebSocket>(null)
    const [ondata,setdata]=useState("")
    const url=process.env.NEXT_PUBLIC_WS

    useEffect(()=>{
      const ws=new WebSocket(`${url}`)
      ws.onopen=()=>{
        console.log("connection established")
      }
      wsRef.current=ws
      ws.onmessage=(message:any)=>{
        setdata(message)
        console.log(message)
      }
      return()=>{
        ws.close()
      }
    },[])
    
    async function submit(dataa:any){
    const message=dataa
      wsRef.current?.send(message)
    }

  return (
    <div>
      home
      <div>
        <div><input type="text" ref={inputRef} /></div>
        <button onClick={()=>
        // @ts-ignore
          submit(inputRef.current?.value)} type='submit'>Send</button>
      </div>
        <div>{
        // @ts-ignore
        ondata.data}</div>
    </div>
  )
}
