// import { useState } from 'react';
import './auth.css';
import { Link } from 'react-router-dom';

export default function Login() {
  return(
    <>
      <div className='container'>
        <div className="all">
          <div className='intro'>
            <img src="../src/components/icons/github.png" alt="" />
            <div className="greet">
              <h1>Welcome Back!</h1>
              <p>Please enter your details to sign in</p>
            </div>
          </div>
          <div className="platform">
            <button>
              <img src="../src/components/icons/github.png" alt="" />
            </button>
            <button>
              <img src="../src/components/icons/search.png" alt="" />
            </button>
            <button>
              <img src="../src/components/icons/search.png" alt="" />
            </button>
          </div>
          <div className="separator">
            <div className='sep1'></div>
            <p>OR</p>
            <div className='sep2'></div>
          </div>
          <div className="input">
            <div className="email">
              <label htmlFor="email">E-Mail Address</label>
              <input type="email" id="email" placeholder='Enter your email..' />
            </div>
            <div className="password">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" placeholder='************' />
            </div>
          </div>
          <div className="rem-for">
            <div className="remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>
            <div className="forgot">
              <a href="#">Forgot Password?</a>
            </div>
          </div>
          <button className='login-btn'>sign in</button>
          <div className="sign-up">
            <p>Don't have an account yet? <Link to="/register">Sign Up</Link></p>
          </div>
        </div>
      </div>
    </>
  );
}
