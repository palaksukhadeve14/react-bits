import { useEffect, useState } from 'react'

import './App.css'
import { useDispatch } from 'react-redux';
import authService from './appwrite/auth';
import { login, logOut } from './store/AuthSlice';
import { Footer, Header } from './components';

function App() {
 const [loading,setloading]=useState(true);
 const dispatch = useDispatch();

 useEffect(()=>{
  authService.getCurrentUser()
  .then((userData)=>{
    if(userData){
      dispatch(login({userData}));
    }
    else{
      dispatch(logOut())
    }
  })
  .finally(()=>{
    setloading(false)
  })
 },[])

 return !loading ? (
    <div className="min-h-screen bg-gray-400">
        <div className="w-full flex flex-col items-center">
            <Header />
            <Footer />
        </div>
    </div>
) : null;
}

export default App
