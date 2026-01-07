import React from 'react'
import './Foot.css'
import img5 from './assets/img5.png'

const Foot = () => {
  return (
    <>
    
    <div>
        <div className='Foot'>
            <h3>What our customer are saying</h3>
            <div className='testi'>
                <div className='left'>
                    <img src={img5} alt="" />
                    <p><b>Edward Newgate</b> <p>Founder Circle</p></p>
                </div>
                <div className='right'>
                    <p>“Our dedicated patient engagement app and 
                        web portal allow you to access information instantaneously (no tedeous form, long calls, 
                        or administrative hassle) and securely”</p>
                </div>   
            </div>
        </div>
         </div>
    </>
    
  )
}

export default Foot