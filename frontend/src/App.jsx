import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
// import Studentcard from './components/Studentcard'
import Dashboard from './pages/Dashboard'
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import Crash from './pages/Crash'
//import ErrorBoundary from './components/ErrorBoundary'
import Register from './pages/Register'
import Login from './pages/Login'
import { sendAImessage } from './services/StudentApi'
import Ask from './pages/Ask'



const App=()=>{
  return(
 <div>
   <Navbar/>
    <div className='flex'> 
    <Sidebar/> 
    {/* <ErrorBoundary> */}

    <Routes>  
        {/* //holds our all route definition and used 'path' nd 'element' */}
      <Route path="/" element={<Dashboard/>}/> 
      <Route path="/about" element={<About/>}/>
      <Route path="/students" element={<Students/>}/>
      <Route path="/settings" element={<Settings/>}/>
      <Route path="/crash" element={<Crash/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/ai/ask" element={<Ask/>}/>
    </Routes>
    {/* </ErrorBoundary> */}
    </div>
    
    {/* <Counter/> */}
    {/* <UserInput/> */}
    
    {/* <Dashboard/> */}
    <Footer/>
    {/* <Login/> */}
    </div>
  )
}
export default App
