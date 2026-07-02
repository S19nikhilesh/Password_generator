import React, { useEffect, useState } from "react";
import reactDOM from "react-dom/client"

function GeneratePassword(){
    let[Count,setCount]=useState(10)
    let[Password,setPassword]=useState(null)
    let[Number,setNumber]=useState(false)
    let[Character,setCharacter]=useState(false)

    function RandomPassword(){
        let pas="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
        if(Number)
            pas+="0123456789"
        if(Character)
            pas+="!@#$%^&*()_+=/*"

        let pass=""
        for(let i=0;i<Count;i++)
            pass+=pas[Math.floor(Math.random()*pas.length)]

        setPassword(pass)
    }

    useEffect(()=>{
        RandomPassword();
    },[Count,Number,Character])
return(
    <>
    <div className="box">

        <h1 className="heading">Password Generator</h1>
        <h2 className="password">{Password}</h2>

        <div className="lower">
            <input type="range" value= {Count} onChange={(e)=>setCount(e.target.value)} min={5} max={50}></input>
            <label >Length({Count})</label>
            <input type="checkbox" defaultChecked={Number} onChange={()=>setNumber(!Number)}></input>
            <label>Number</label>
            <input type="checkbox" defaultChecked={Character} onChange={()=>setCharacter(!Character)}></input>
            <label>Character</label>
        </div>


    </div>
    </>
)


}
reactDOM.createRoot(document.getElementById('root')).render(<GeneratePassword/>)