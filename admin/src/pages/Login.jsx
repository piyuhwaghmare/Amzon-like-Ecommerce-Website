import React, { useState, useContext } from 'react'
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FaEyeSlash } from "react-icons/fa";
import { authDataContext } from '../context/AuthContext.jsx';
import axios from 'axios'
import { adminDataContext } from '../context/AdminContext.jsx';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    
    let [show, setshow] = useState(false);
    let [email, setemail] = useState("");
    let [password, setpassword] = useState("");
    let { adminData, getAdmin } = useContext(adminDataContext);
    let navigate = useNavigate();

    let { serverUrl } = useContext(authDataContext);

    const AdminLogin = async (e) => {
        e.preventDefault();
        try {
             const result = await axios.post(serverUrl + '/api/auth/adminlogin', {
                email, password}, {
                  withCredentials: true
             })

             console.log(result.data);
             getAdmin();
             navigate("/");
        }
        catch (error) {
           console.log(error)
        }
    }

  return (
    <div 
          className='w-screen h-screen flex flex-col items-center justify-start'
          style={{
            background: 'linear-gradient(to bottom, #141414, #0c2025)',
            color: '#ffffff',
            minHeight: '100vh'
          }}
        >
          <div className='w-full h-20 flex items-center justify-start px-[30px] gap-[10px] cursor-pointer'>
             <img src="./src/assets/E_commerce_logo.jpg" alt="E_commerce Website Logo" className='w-[40px] h-[40px]' />
             <h1 className='text-[22px] font-sans'>NexusMart</h1>
          </div>
    
          <div className='w-full h-25 flex items-center justify-center flex-col gap-[10px]' style={{ color: '#ffffff' }}>
             <span className='text-[25px] font-semibold' style={{ color: '#ffffff' }}>Login Page</span>
             <span className='text-[16px]' style={{ color: '#ffffff' }}>Welcome to NexusMart, Apply to Admin Login</span>
          </div>
    
          <div className='max-w-[600px] w-[90%] h-[400px] border-[1px] border-[#96969635] rounded-lg shadow-lg flex items-center justify-center' style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)', backdropFilter: 'blur(10px)' }}>
              <form action="" onSubmit={AdminLogin} className='w-[90%] h-[90%] flex flex-col items-center justify-start gap-[20px]'>
                 <div className='w-[90%] h-[400px] flex flex-col items-center justify-center gap-[15px] relative'>
                    <input type='text' className='w-[100%] h-[50px] border-[2px] border-[#96969635] rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold' style={{ backdropFilter: 'blur(5px)' }} placeholder='Email' value={email} onChange={(e) => setemail(e.target.value)} required/>
                    <input type={show ? "text" : "password"} className='w-[100%] h-[50px] border-[2px] border-[#96969635] rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold' style={{ backdropFilter: 'blur(5px)' }} placeholder='Password' value={password} onChange={(e) => setpassword(e.target.value)} required />
                    {show && <MdOutlineRemoveRedEye className='w-[20px] h-[20px] cursor-pointer absolute right-[5%] bottom-[53%]' onClick={() => setshow(prev => !prev)}/>}
                    {!show && <FaEyeSlash className='w-[20px] h-[20px] cursor-pointer absolute right-[5%] bottom-[53%]' onClick={() => setshow(prev => !prev)} />}
                    <button className='w-[100%] h-[50px] bg-[#6060f5] rounded-lg flex items-center justify-center m-[20px] text-[17px] font-semibold'>Login</button>
                 </div>
              </form>
          </div>
        </div>
  )
}

export default Login
