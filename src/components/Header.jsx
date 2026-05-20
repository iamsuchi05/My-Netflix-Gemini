import React, { useEffect } from 'react'
import { auth } from '../utils/firebase';
import {onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, removeUser } from '../utils/userSlice';
import { LOGO, SUPPORTED_LANGUAGES } from '../utils/constants';
import {toggleGptSearchView} from '../utils/gptSlice'
import { changeLanguage } from '../utils/configSlice';


const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const  user = useSelector((store) => store.user)
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch)

  function handleSignOut() {
    signOut(auth).then(() => {})
    .catch((error) => {
        navigate('/error');
    });
  }

      useEffect(() => {
       const unsubscribe =  onAuthStateChanged(auth, (user) => {
        if (user) {

            const {uid,email,displayName} = user;
            dispatch(
                addUser({
                    uid:uid,
                    email:email,
                    displayName:displayName,
                })
            )

            navigate("/browse")
           
            // ...
        } else {
            dispatch(removeUser());
            navigate("/")
            
            // User is signed out
            // ...
        }
});

return () => unsubscribe();

    },[]
)


    function hanldeLanguageChange(e) {
        dispatch(changeLanguage(e.target.value))
    }

  return (
    <div className='logo-container'>
        <img src={LOGO}
        width={190} alt='kaka'/>
        {user && (<div>
     {  showGptSearch && (<select className='options-container' onChange={hanldeLanguageChange}>
                {SUPPORTED_LANGUAGES.map((lang) => <option key={lang.identifier} value={lang.identifier}>{lang.name}</option> )}
                
                
            </select>)}
            <button className="gpt-button"   onClick={() => dispatch(toggleGptSearchView())} >
               {showGptSearch ? "Home Page" : "GPT Search" } </button>
          <img className='profile-pic' src='https://occ-0-2186-2164.1.nflxso.net/dnm/api/v6/SO2HoVCx33X8phZh2pZZmQ4QgNY/AAAABRP6SL7J9mH32DDa0kyBEE3_tclA1V66hJtgSTIadI2haxJW0AdT6t_WdCvy0dNRayckLyJnGpae2HcSpJY7C1yh2Uo3lBspGds-vY0.png?r=229'
           width={50}/>
           <button className='sign-out' onClick={handleSignOut}>Sign Out</button>
        </div>)}
    </div>
  )
}

export default Header