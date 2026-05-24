// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import './slide.css'
 
import Home from './project/home'
import{ BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import About from './project/About';
import Contact from './project/contact';
import News from './project/News';
import HomeData from './project/homedata';
import Login from './project/login';
import Signup from './project/signup';
import Cricket from './project/cricket';
import Football from './project/football';
import Shuttle from './project/shuttle';
import Test from './project/test';
import Odi from './project/odi';
import Ipl from './project/ipl';
import Fifa from './project/fifa';
import Isl from './project/isl';
import Pl from './project/pl';
import China from './project/bat1';
import India from './project/bat2';
import Premier from './project/bat3';



function App() {

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Home/>} >
      <Route index element={<HomeData/>} />
     
      <Route path="About" element={<About/>} />
      <Route path="Contact" element={<Contact/>} />
      <Route path="News" element={<News/>} />
      <Route path="Cricket" element={<Cricket/>} />
      <Route path="Football" element={<Football/>} />
      <Route path="Shuttle" element={<Shuttle/>} />
      <Route path="Test" element={<Test/>} />
      <Route path="Odi" element={<Odi/>} />
      <Route path="Ipl" element={<Ipl/>} />
      <Route path="Fifa" element={<Fifa/>} />
      <Route path="Isl" element={<Isl/>} />
      <Route path="Pl" element={<Pl/>} />
      <Route path="China" element={<China/>} />
      <Route path="nbc" element={<India/>} />
      <Route path="pbl" element={<Premier/>} />

     
      </Route>
      <Route path="login" element={<Login/>} />
      <Route path="signup" element={<Signup/>} />
      
     </Routes>
     
     </BrowserRouter>
   

    
    {/* <Slide/> */}
    </>
  )
}

export default App
