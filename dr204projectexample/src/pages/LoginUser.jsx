import React, { useEffect, useState } from 'react';
import '../styles/Auth.css'; // Add your custom CSS here
import axios from 'axios';
import OTPInput from './OTPInput';
import HomeMain from './HomeMain';

const LoginUser = ({ setUserTypes = () => {}, setRoleType = () => {} }) => {
  const [userEmail, setUserEmail] = useState('');
  const [userPassword,setUserPassword]=useState('');
  const [successFlag,setSuccessFlag] =useState(false);
  const [otpStatus,setOtpStatus]=useState(true);
  const [submitValue,setSubmitValue]=useState(true);
  const [homeStatus,setHomeStatus]=useState(false);

  useEffect(() => {

        },[homeStatus]);
      
  const handleSubmit = async (e) => {
    e.preventDefault();
    try
    {
      setSubmitValue(false);
      const requestData ={
        p_useremail:userEmail,
        p_userpassword:userPassword,
      };
      const resp=await axios.post('http://localhost:2911/loginvalid',null,{params: requestData});
      
      if(Number(resp.status)===200)
      {
        const msg=resp.data;
        const split_msg=msg.split('#');
        console.log(split_msg[0]);
        alert(split_msg[0]);
        setUserTypes(split_msg[1]);
        setRoleType(split_msg[2]);
        //alert(resp.data);
        setSuccessFlag(true);
        setHomeStatus(true);
        
        console.log(homeStatus);
      }
      // else
      // {
      //   alert(resp.data);
      //   setHomeStatus(false);
      // }
    }
    catch(error)
    {
      try
      {
          if(error.response.status===408)
          {
            
            const requestData1 ={
              p_useremail:userEmail,
            };
            const resp1=await axios.post('http://localhost:2911/resend-otp',null,{params: requestData1});
            alert(error.response.data);
            setSuccessFlag(false);
            setOtpStatus(false);
          }
          // else
          // {
          //   alert(error.response.data);
          // }
      }
      catch(error)
      {
        setSuccessFlag(false);
        setOtpStatus(true);
      }
      finally
      {
        setSubmitValue(true);
      }
    }
    finally
    {
      setSubmitValue(true);
    }
  };

  return (
    <>
    {!homeStatus && (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Login to Your Account</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email:</label>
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
            <label>Password:</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="auth-button" disabled={!otpStatus}>{submitValue? 'Login':'Processing....'}</button>
        </form>
      </div>
    </div>
    )}
    {!otpStatus && (
      <OTPInput emailAddress={userEmail}/>
    )}

    {homeStatus && (
      <HomeMain />
    )}
  </>  
  );
};

export default LoginUser;



