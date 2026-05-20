import React, { useRef, useState } from 'react'
import Header from './Header'
import { checkValidateData } from '../utils/validate';
import { createUserWithEmailAndPassword,signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import {auth} from '../utils/firebase'
import { addUser } from '../utils/userSlice';
import { useDispatch } from 'react-redux';


const Login = () => {

  const [isSignInForm,setIsSignInForm] = useState(true);
  const [errorMessage,setErrorMessage] = useState(null);

  const dispatch = useDispatch();

  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);


  function handleButtonClick(e) {
    console.log(email.current.value)
    console.log(password.current.value)
    const message = checkValidateData(email.current.value,password.current.value);
    setErrorMessage(message);

    if(message) return;

    
    if(!isSignInForm) {
          createUserWithEmailAndPassword(auth,email.current.value,password.current.value)
          .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            updateProfile(user, {
              displayName: name.current.value, 
              photoURL: "https://example.com/jane-q-user/profile.jpg"
            }).then(() => {
                      const {uid,email,displayName} = auth.currentUser;
                      dispatch(
                      addUser({
                         uid:uid,
                         email:email,
                         displayName:displayName,
                            })
                          )
              
            }).catch((error) => {
              setErrorMessage(error.message);
              // ...
            });
             console.log(user);
           
            // ...
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message; 
            setErrorMessage(errorCode + "-" + errorMessage)
            // ..
          });

    }
    else {
        //Sign in Logic

        signInWithEmailAndPassword(auth,email.current.value,password.current.value)
        .then((userCredential) => {
          // Signed in 
          const user = userCredential.user;
          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(error + "-" + errorMessage)
        });
          }

  }


  function toggleSignInForm() {
    setIsSignInForm(!isSignInForm);
  }

  return (
    <div className='hero'>
        <Header/>
        <div className='dark-tint'></div>
        <div className='bg-image'>
            <img src='https://assets.nflxext.com/ffe/siteui/vlv3/5bd3572a-0d1b-4228-aaa7-5b2dc45952b2/web/IN-en-20260413-TRIFECTA-perspective_4100808f-7dc6-4c78-8677-18db2989f7bc_large.jpg'/>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className='form-container'>
          
            <h1>{ isSignInForm ? "Sign In" : "Sign Up"}</h1>
          { !isSignInForm &&  <input type='text'ref={name} placeholder='Enter Your Name' />}
            <input type='email' ref={email} placeholder='Email Address' />
            <input type='password' ref={password} placeholder='Password' />

            <p className='passowd-validation'>{errorMessage}</p>
            <button type='button' onClick={handleButtonClick}>{ isSignInForm ? "Sign In" : "Sign Up"}</button>

            <p  onClick={toggleSignInForm}>
              { isSignInForm ? "New to Netflix? Sign up Now" : "Already Registered? Sign In Now"}
              </p>
        </form>
    </div>
  )
}

export default Login