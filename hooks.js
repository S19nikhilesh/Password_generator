import React, { useMemo, useState } from "react";
import reactDOM from "react-dom/client"

function App(){
    let [Count,setCount]=useState(0)
    let [Num,setNum]=useState(0)

    function increment(){
        Count=Count+1
        setCount(Count)
    }

    function fibo(n){
        if (n<=1)
            return n
        return fibo(n-1)+fibo(n-2)
    }

    const result=useMemo(()=>fibo(Num),[Num])
    return(
        <>
            <h1 className="heading">Count :{Count}</h1>
            <button onClick={increment}>Increment</button>

            <h2>Fibonacci number:{result}</h2>
            <input type="text" value={Num} onChange={(e)=>setNum(e.target.value)}></input>
        </>
    )
}
reactDOM.createRoot(document.getElementById('root')).render(<App/>)