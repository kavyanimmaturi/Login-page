"use client";
import { useState } from "react";
import "./LoginPage.css";

export default function LoginPage(){
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
   
    
    const handleLogin = (event) => {
        event.preventDefault();

        if(!email || !password) {
             alert("Please fill all fields");
             return;
        }

       localStorage.setItem("isLoggedIn", true);
       localStorage.setItem("userEmail", email);

    }      
  return (
    
    <form className="login-form">
        <div className="logo-cont">
        <img src="https://res.cloudinary.com/dtv22dsxc/image/upload/v1771509951/logo_mk5gkq.png" className="logo"/>
   </div>
        <h2>Welcome Back...</h2>
        <p className="subtitle">Login to your account</p>

        <div className="input-cont">
            <input type="email" 
            placeholder="name@example.com"
             className="input-box"
             value={email}
             onChange={(event) => setEmail(event.target.value)}
             />
        </div>

        <div className="input-cont password-field">
            <input type="password"
             placeholder="password"
              className="input-box"
               value={password}
               onChange={(e) => setPassword(e.target.value)}
              />
        </div>

        <div className="options">
            <label>
                <input type="checkbox" className="checkbox"/>
                Remember me
            </label>
            <a href="#">Forgot Password?</a>
        </div>

        <button type="submit" className="login-btn">Login</button>

        <div className="divider">OR</div>

        <div className="social-icons">
            <img src="https://res.cloudinary.com/dtv22dsxc/image/upload/v1771507419/google_nuqpsw.png" className="img-1"/>
            <img src="https://res.cloudinary.com/dtv22dsxc/image/upload/v1771508214/linkedin_ubqjmt.png" className="img-2"/>
        </div>
        <p className="signup-text">
            Dont have an account? <a href="#" className="span">Sign up for free</a>
        </p>
        
    </form>
    
      
  )
}

