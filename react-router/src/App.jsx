import React from 'react'
import Home from './pages/Home';
import About from './pages/About';
import Details from './pages/Details';
import Shopping from './pages/Shopping';
import NavBar from './components/NavBar';
import ErrorPage from './pages/ErrorPage';
import Items from './pages/Items';
import { BrowserRouter, Route , Routes } from "react-router-dom";
import Contact from './pages/Contact';



const App = () => {
 return(
  <>
  <div className="bg-red-200">
    <NavBar />
  <Routes>
   <Route path='/' element={<Home />}/>
   <Route path='/About' element={<About />}/>
   <Route path='/Details' element={<Details />}/>
   <Route path='/Items' element={<Items />}/>
   <Route path='/Shopping' element={<Shopping />}/>
   <Route path='*' element={<ErrorPage />}/>
   <Route path='/Contact' element={<Contact />}/>
  </Routes>

  </div>
    
  
  </>
  
 )

}

  

export default App;
