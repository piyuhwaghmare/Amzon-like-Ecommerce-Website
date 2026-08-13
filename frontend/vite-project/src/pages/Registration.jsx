import React, {useState, useContext} from 'react'
import { useNavigate } from 'react-router-dom' 
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FaEyeSlash } from "react-icons/fa";
import { AuthDataContext, UserDataContext } from "../context/Context";
import axios from 'axios';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../../utils/Firebase';

const Registration = () => {
    console.log('Registration component rendering');
    
    const [show, setshow] = useState(false);

    let {serverUrl} = useContext(AuthDataContext);

    let navigate = useNavigate();

    let [name, setname] = useState("");
    let [email, setemail] = useState("");
    let [password, setpassword] = useState("");
    let { getcurrentuser } = useContext(UserDataContext)

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
          const result = await axios.post(serverUrl + '/api/auth/registration', {
            name,
            email,
            password
          },{withCredentials: true});
          getCurrentUser()
          navigate("/")
          console.log(result.data);
        }
        catch (error) {
            console.log("Signup error:", error);
        }
    }

    const googleSignup = async () => {
        try {
           const response = await signInWithPopup(auth, provider);
           let user = response.user;
           let name = user.displayName;
           let email = user.email;

           const result = await axios.post(serverUrl + '/api/auth/googlelogin', {
            name,
            email
           },{withCredentials: true});
           console.log(result.data);
           navigate("/")
        }
        catch (error) {
            console.log("Google login error:", error);
        }
    }

  return (
    <div 
      className='w-[100vw] h-[100vh] flex flex-col items-center justify-start'
      style={{
        background: 'linear-gradient(to bottom, #141414, #0c2025)',
        color: '#ffffff',
        minHeight: '100vh'
      }}
    >
      <div className='w-[100%] h-[80px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer' onClick={() => navigate("/")}>
         <img src="./src/assets/E_commerce_logo.jpg" alt="E_commerce Website Logo" className='w-[40px] h-[40px]' />
         <h1 className='text-[22px] font-sans'>E_commerce</h1>
      </div>

      <div className='w-[100%] h-[100px] flex items-center justify-center flex-col gap-[10px]' style={{ color: '#ffffff' }}>
         <span className='text-[25px] font-semibold' style={{ color: '#ffffff' }}>Registration Page</span>
         <span className='text-[16px]' style={{ color: '#ffffff' }}>Welcome to E_commerce, Place your order</span>
      </div>

      <div className='max-w-[600px] w-[90%] h-[500px] border-[1px] border-[#96969635] rounded-lg shadow-lg flex items-center justify-center' style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)', backdropFilter: 'blur(10px)' }}>
          <form action="" onSubmit={handleSignup} className='w-[90%] h-[90%] flex flex-col items-center justify-start gap-[20px]'>
             <div className='w-[90%] h-[50px] bg-[#42656cae] rounded-lg flex items-center justify-center gap-[10px] py-[20px] cursor-pointer' onClick={googleSignup}>
                <img src='/src/assets/Google_icon.jpg' alt="Google_logo" className='w-[20px]'/> Registration with Google
             </div>
             <div className='w-[100%] h-[20px] flex items-center justify-center gap-[10px]'>
                <div className='w-[40%] h-[1px] bg-[#96969635]'></div> OR <div className='w-[40%] h-[1px] bg-[#96969635]'></div>
             </div>
             <div className='w-[90%] h-[400px] flex flex-col items-center justify-center gap-[15px] relative'>
                <input type='text' className='w-[100%] h-[50px] border-[2px] border-[#96969635] rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold' style={{ backdropFilter: 'blur(5px)' }} placeholder='Username' value={name} onChange={(e) => setname(e.target.value)} required/>
                <input type='text' className='w-[100%] h-[50px] border-[2px] border-[#96969635] rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold' style={{ backdropFilter: 'blur(5px)' }} placeholder='Email' value={email} onChange={(e) => setemail(e.target.value)} required/>
                <input type={show ? "text" : "password"} className='w-[100%] h-[50px] border-[2px] border-[#96969635] rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold' style={{ backdropFilter: 'blur(5px)' }} placeholder='Password' value={password} onChange={(e) => setpassword(e.target.value)} required />
                {show && <MdOutlineRemoveRedEye className='w-[20px] h-[20px] cursor-pointer absolute right-[5%]' onClick={() => setshow(prev => !prev)}/>}
                {!show && <FaEyeSlash className='w-[20px] h-[20px] cursor-pointer absolute right-[5%]' onClick={() => setshow(prev => !prev)} />}
                <button className='w-[100%] h-[50px] bg-[#6060f5] rounded-lg flex items-center justify-center m-[20px] text-[17px] font-semibold'>Create account</button>

                <p className='flex gap-[10px]'>You have any account? <span className='text-[#5555f6cf] text-[17px] font-semibold cursor-pointer' onClick={() => navigate("/login")}>Login</span></p>
             </div>
          </form>
      </div>
    </div>
  )
}

export default Registration
