import { useState } from 'react'
import './App.css'
import NavBar from './Components/NavBar'
import Hero from './Components/Hero'
import JobListings from './Components/JobListings'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Login from './Components/Login'
import SignUP from './Components/SignUP'
import { useMycontext } from './Components/ContextAPI'
import AllJobs from './Components/AllJobs'
import Apply_popup from './Components/Apply_popup'
import Job_Posting from './Components/Job_Posting'
import APIs from './Components/APIs'

function App() {
  const [count, setCount] = useState(0)
  const{theme} = useMycontext();
  return (
      <div className={`min-w-full h-screen overflow-x-hidden ${theme} dark:bg-zinc-800`}>
        <NavBar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<SignUP/>}/>
          <Route path='/all_jobs' element={<AllJobs/>}/>
          <Route path='/apply' element={<Apply_popup/>}/>
          <Route path='/post' element={<Job_Posting/>}/>
          <Route path='/api' element={<APIs/>}/>
        </Routes>
      </div>
  )
}

export default App
