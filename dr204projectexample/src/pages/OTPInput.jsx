import React,{useState,useEffect} from "react";
import "../styles/OTPInput.css";
import axios from "axios";
import LoginUser from "./LoginUser";
const OTPInput = ({emailAddress}) => {
 const [otp, setOtp] = useState(new Array(6).fill(""));
 const [timeLeft, setTimeLeft] = useState(120);
 const [canVerify,setCanVerify]=useState(true);
 const [otpVerify,setOtpVerify]=useState(false);

   const handleChange = (element, index) => {
    if (!/^[0-9]$/.test(element.value) && element.value !== "") return; // Only numbers allowed

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Auto-focus next box
    if (element.value && element.nextSibling && index < otp.length - 1) {
      element.nextSibling.focus();
    }
  };

    useEffect(() => {
    if (timeLeft <= 0){
        setCanVerify(false);
        return;
    } 
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

    const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const handleVerify = async (e) => {
      e.preventDefault(); 
    const v_otpvalue=parseInt(otp.join(""),10);
    const response = await axios.post("http://localhost:2911/verify-otp",null,{params:{p_useremail: emailAddress,p_otpvalue: v_otpvalue}}); 
    const res=response.data;
    alert(response.data);

    if(res.includes('Sucess'))
    {
        setOtpVerify(true);
    }
    else
    {
        setOtpVerify(false);
    }
    
  };
    return(
<>
{!otpVerify && (
     <div className="otp-page">
      <div className="otp-card">
        <h2 className="otp-title">OTP Verification</h2>
        <p className="otp-subtitle">Enter the 6-digit code sent to your email <strong>{emailAddress}</strong></p>

        <div className="otp-timer">
          <span>Time Remaining:{formatTime()} </span>
          <div
            className="otp-timer-bar"
            style={{ width: `${(timeLeft / 120) * 100}%` }}
          ></div>
        </div>

        <form className="otp-form" onSubmit={(e) => e.preventDefault()}>
          <div className="otp-input-group">
             {otp.map((data, index) => (
              <input
              key={index}
                type="text"
                maxLength="1"
                value={data}
                className="otp-input"
                onFocus={(e) => e.target.select()}
                onChange={(e) => handleChange(e.target, index)}
              />
             ))};
          </div>

          <div className="otp-buttons">
            {canVerify && (<button type="submit" className="otp-btn verify" onClick={handleVerify}>
              Verify
            </button>)}
            {!canVerify && (<button type="submit" className="otp-btn verify">
              Regenerate OTP
            </button>
            )}


            <button type="button" className="otp-btn cancel">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
    )}
    {otpVerify && (
        <LoginUser/>
    )}
</>
  );
};

export default OTPInput;