import React, { useState } from 'react';
import '../styles/Auth1.css'; // Make sure this CSS file exists
import axios from 'axios';
import ReCAPTCHA from "react-google-recaptcha";
import OTPInput from './OTPInput';


const RegisterUser = () => {
  const [message,setMessage] =useState('');
  const [userName,setUserName]=useState('');
  const [userEmail,setUserEmail]=useState('');
  const [userPassword,setUserPassword]=useState('');
  const [userRole,setUserRole]=useState(1);
  const [loadStatus,setLoadStatus]=useState(false);
  const [captchaToken,setCaptchaToken]=useState(null);
  const [modalOTP,setModalOTP]=useState(false);
  // const [formData, setFormData] = useState({
  //   username: '',
  //   email: '',
  //   password: ''
  // });

  // const handleChange = (e) => {
  //   setFormData({ 
  //     ...formData, 
  //     [e.target.name]: e.target.value 
  //   });
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    
  if (!captchaToken) {
    setMessage("Please complete the CAPTCHA");
    return;
  }


    setLoadStatus(true);

    try
    {
    const captchaVerifyRes = await axios.post("http://localhost:2911/verify-captcha", {
      token: captchaToken
    });
  
      if (captchaVerifyRes.data !== "Captcha verified successfully") {
      setMessage("CAPTCHA verification failed");
      setLoadStatus(false);
      return;
    }
   
    
    const requestData ={
      p_username:userName,
      p_useremail:userEmail,
      p_userpassword:userPassword,
      p_usertype:userRole,
    };
    try{
    const response= await axios.post('http://localhost:2911/newuser',null,{params: requestData});

    console.log('Registering user:');
    alert(response.data)
    setMessage(response.data)
    setLoadStatus(false);
    // TODO: Send data to backend API
    }
    catch(error)
    {
      setMessage(error.message)
    }
    finally
    {
      setLoadStatus(false);
      setModalOTP(true);
    }
     }
  catch(error)
  {
    setMessage(error.message)
    setLoadStatus(false);
  }
  finally{
    
  }
  };

  return (
    <>
    {!modalOTP && (

    <div className="auth-container">
      <div className="auth-card">
        <div style={{ color:'red',fontWeight: 'bold',textAlign:'center' }}>{ message }</div>
        <h2 className="auth-title">Create Your Account</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)}
              required
            />
            <div className="form-group captcha-container">
            <ReCAPTCHA sitekey="6LeMUqIrAAAAAD2Ozbsl9UqV1zRkeAUuD1JqYCLh" onChange={(token) => setCaptchaToken(token)}/>
            </div>
          </div>
          <button type="submit" className="auth-button" disabled={loadStatus}> { loadStatus ? 'Processing....':'Register' }</button>
        </form>
      </div>
    </div>
    )}

    {modalOTP && (
      <OTPInput emailAddress={userEmail}/>
    )}
  </>  
  );
};

export default RegisterUser;

