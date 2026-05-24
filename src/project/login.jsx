import React, { useState } from 'react'
import { ToastContainer , toast, Bounce } from 'react-toastify' 
import 'react-toastify/dist/ReactToastify.css';
import './login.css';
import Signup from './signup';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';



const Login = () => {
    const navigate = useNavigate();
    
    const [data, setData] = useState({
        email: "",
        password: ""
    })
    const [show,setShow] = useState(false);
    const Loginpage = ()=>{
        const Emailregex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const Passwordregex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if(data.email === ""){
            toast.error("Email is required")
    }else if(!Emailregex.test(data.email)){
        toast.error("Email is not valid");
    }else if(data.password === ""){
        toast.error("Password is required");
    }else if(!Passwordregex.test(data.password)){
        toast.error("Password must be at least 8 characters long and contain at least one letter and one number");
    }else{
        toast('✅ Login Successfully!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
        });
        setTimeout(() => {
            navigate("/");
          }, 1500);
    };
};
     if(show){
        return <Signup/>
     }
    


    return (
        <>
           <div className="header">
        <div  id='logo-bdr'> <img src="sportslogo.png" alt="logo"  id='logo'/></div>
        <div id='logo-bdr1'><img src="emblem.png" alt="" id='emblem'/></div>
        <h1 id='kh'>Khelo </h1><h1 id='in'>India</h1>
        <h2 id='yg'>Youth Games</h2>
        </div>
         <ToastContainer/>
        <div className='login-form'>
        <div className='form-details'>
            <h1 id='login-head'>Login</h1>
        <input type="email" autocomplete="off" placeholder='Email' id='inpt' value={data.email} onChange={(e)=>setData({...data,email:e.target.value})}/>
        <input type="password" autocomplete="off" placeholder='Password' id='inpt' value={data.password} onChange={(e)=>setData({...data,password:e.target.value})}/>
        <button type='button' id='btn' onClick={Loginpage}>Login</button>
        {/* <button type='button' onClick={()=>{setShow(true)}}>Login</button> */}
        <div className='login'>
            
            <h2>Welcome to Khelo India Youth Games</h2>
            <h3 style={{textAlign: 'center'}}>Login to your account</h3>
            <h4 style={{textAlign: 'center'}}>Don't have an account? <button type='button' id='sign-up' onClick={()=> {navigate('/Signup'), setShow(true)}}>Signup</button></h4>
            </div>
            </div>
            </div>
       
      

        </>
    )
}
export default Login;