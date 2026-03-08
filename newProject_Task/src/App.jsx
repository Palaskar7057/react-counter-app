import { useState,useCallback, useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {
  const[length,setLength]=useState(8);
  const[numberALlowed,setNumberAllwoed]=useState(false);
  const[charAllowed,setCharAllowed]=useState(false);
  const[password,setPassword]=useState("")
 
  //useRef hook
 const passwordRef=useRef(null)

 const passwordGenerator = useCallback(() => {

  

    let pass = "";
    let str = "DidyouknowthatVaticanCityisthesmallestcountry";
    if(numberALlowed)str+="01234567"
    if(charAllowed)str+="@$$#@!*&**&^"

    for(let i=1;i<=length;i++){
      let char= Math.floor(Math.random()*str.length+1);

      pass+=str.charAt(char)
    }


    setPassword(pass)

  },[length,numberALlowed,charAllowed,setPassword]);

  

  const copyPasswordClipboard=useCallback(()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,999);    //only select the valu range in 
    window.navigator.clipboard.writeText(password)
  }
  ,[password])


  useEffect(()=>{
    passwordGenerator()
  },[length,numberALlowed,charAllowed,passwordGenerator])


   
  return (
    <>
   <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-6 py-6 my-20 bg-gray-800">
  
  <h1 className="text-white text-center text-xs mb-4">
  Password generator
</h1>

  <div className="flex bg-white rounded-lg overflow-hidden">
    <input
      type="text"
      value={password}
      placeholder="Password"
      readOnly
      className="w-full px-3 py-2 outline-none text-gray-700"
      ref={passwordRef}
    />

    <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'  onClick={copyPasswordClipboard}
    >copy</button>
  </div>
   <div className='flex text-sm gap-x-2 text-red-500' >
    <div className='flex items-center gap-x-1 ' >
      <input type="range" 
      min={6}
      max={100}
      value={length}
      className='cursor-pointer'
      onChange={(e)=>{setLength(e.target.value)}}
      />
      <label>Length: {length}</label>
      <div className='flex items-center gap-x-1'>
    <input
      type="checkbox"
      defaultChecked={numberALlowed}
      id="numberInput"
      onChange={()=>{
        setNumberAllwoed((prev)=>!prev);
      }}
    />
    <label htmlFor="numberInput">Numbers</label>
  </div>
    </div>
    
    <div className='flex items-center gap-x-1 ' >
      <input type="checkbox"
      defaultChecked={numberALlowed}
      id="numberInput"
      onChange={()=>{
        setNumberAllwoed((prev)=>!prev);
        
      }}

      >
        
       </input>
       <label htmlFor="characterInput">Characters</label>


</div>





   </div>
</div>
    </>
  );
}

export default App
