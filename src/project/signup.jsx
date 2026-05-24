import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './signup.css';

function Signup() {
  const [sign, setSign] = useState({
    firstname: '',
    lastname: '',
    dob: '',
    email: '',
    password: '',
    cpassword: ''
  });

  const navigate = useNavigate();

  const signupPage = () => {
    const EmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (sign.firstname === '') {
      toast.error('First Name is required');
    } else if (sign.lastname === '') {
      toast.error('Last Name is required');
    } else if (sign.dob === '') {
      toast.error('Date of Birth is required');
    } else if (sign.email === '') {
      toast.error('Email is required');
    } else if (!EmailRegex.test(sign.email)) {
      toast.error('Email is not valid');
    } else if (sign.password === '') {
      toast.error('Password is required');
    } else if (sign.password.length < 6) {
      toast.error('Password must be 6 characters long');
    } else if (sign.cpassword === '') {
      toast.error('Confirm Password is required');
    } else if (sign.cpassword !== sign.password) {
      toast.error('Password and Confirm Password do not match');
    } else {
    
      localStorage.setItem("user", JSON.stringify(sign));
      toast.success("Signup Successful!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });

 
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    }
  };

  return (
   <>
     <div className="header">
        <div  id='logo-bdr'> <img src="sportslogo.png" alt="logo"  id='logo'/></div>
        <div id='logo-bdr1'><img src="emblem.png" alt="" id='emblem'/></div>
        <h1 id='kh'>Khelo </h1><h1 id='in'>India</h1>
        <h2 id='yg'>Youth Games</h2>
        </div>
    <div className='signup-form'>
        <div className='signup-details'>
      <h2 id='sin'>Signup Page</h2>
      
        <input type="text" autocomplete="off" placeholder='First Name' id='sign-inpt' onChange={(e) => setSign({ ...sign, firstname: e.target.value })} />
        <input type="text" autocomplete="off" placeholder='Last Name' id='sign-inpt' onChange={(e) => setSign({ ...sign, lastname: e.target.value })} />
        <input type="date" autocomplete="off" placeholder='Date Of Birth' id='sign-inpt' onChange={(e) => setSign({ ...sign, dob: e.target.value })} />
        <input type="email" autocomplete="off" placeholder='Email'id='sign-inpt' onChange={(e) => setSign({ ...sign, email: e.target.value })} />
        <input type="password" autocomplete="off" placeholder='Password' id='sign-inpt' onChange={(e) => setSign({ ...sign, password: e.target.value })} />
        <input type="password" autocomplete="off" placeholder='Confirm Password'id='sign-inpt' onChange={(e) => setSign({ ...sign, cpassword: e.target.value })} />
        <button type="button" id='sign-btn' onClick={signupPage}>Signup</button>
        <div className='login'>
          
            <h4 style={{textAlign: 'center'}}>If You Have Already Have An Account <button type='button' id='sign-up' onClick={()=> {navigate('/Login'), setShow(true)}}>Login</button></h4>
             
            </div>
    
      <ToastContainer />
      </div>
    </div>
   </>
  );
}

export default Signup;


