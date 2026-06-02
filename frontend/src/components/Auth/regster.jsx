// import { useState } from 'react';
import './auth.css';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';

export default function Register() {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log(data);
    };
  return(
    <>
        <form action="" onSubmit={handleSubmit(onSubmit)}>
            <div className='container'>
                <div className="all">
                    <div className='intro'>
                        <img src="../src/components/icons/github.png" alt="" />
                        <div className="greet">
                        <h1>Create Account</h1>
                        <p>Please enter your details to sign up</p>
                        </div>
                    </div>
                    <div className="platform">
                        <button>
                        <a href=""><img src="../src/components/icons/github.png" alt="" /></a>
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
                        <div className="username">
                        <label htmlFor="username">Username</label>
                        <input type="text" {...register("username", {
                            required: "Username is required",
                            pattern: {
                                value: 4,
                                message: "Username requires at least 4 characters"
                            }
                        })} id="username" placeholder='Enter your username..' />
                        {errors.username && <div className='error'>{errors.username.message}</div>}
                        </div>
                        <div className="email">
                        <label htmlFor="email">E-Mail Address</label>
                        <input {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Please enter a valid email address"
                            }
                        })} id="email" placeholder='Enter your email..' />
                        {errors.email && <div className='error'>{errors.email.message}</div>}
                        </div>
                        <div className="password">
                        <label htmlFor="password">Password</label>
                        <input type="password" {...register("password", {
                            required: "Password is required",
                            pattern: {
                                value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
                                message: "Password must be strong"
                            }
                        })} id="password" placeholder='************' />
                        {errors.password && <div className='error'>{errors.password.message}</div>}
                        </div>
                    </div>
                    <button className='login-btn' type='submit' >sign up</button>
                    <div className="sign-up">
                        <p>Already have an account? <Link to="/">Sign In</Link></p>
                    </div>
                </div>
            </div>
      </form>
    </>
  );
}
