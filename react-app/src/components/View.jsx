import React from 'react'
import { useState,useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import{ useParams} from 'react-router-dom'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import './View.css'

const View = () => {
  const{id}=useParams();
  const  allpaste=useSelector((state)=>state.paste.paste);
  const paste=allpaste.filter((p)=>p._id===id)[0];
  return (
     <div className='view'>
    <div>
 <input
  className='input-field'
  type='text'
  placeholder='Enter your text here'
  value={paste?.title || ''}
  disabled
  onChange={(e)=>setInput(e.target.value)}
  />
  

    </div>
 
 
  <div>
    <br/>
    <textarea
   className='text-area'
    placeholder='Enter your content here'
    value={paste?.content || ''}
    disabled
    onChange={(e)=>setValue(e.target.value)}
    rows={30}
  
    />
  </div>
    <button onClick={()=>{
                  navigator.clipboard.writeText(paste?.content)
                  toast.success("Copied to clipboard")
                }}>Copy</button>
  </div>
  
 
   
  )
}

export default View
