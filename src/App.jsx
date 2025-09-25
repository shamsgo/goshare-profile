import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import './css/style.css'
// import '../src/css/bootstrap.min.css'
// Pages
import Navbar from './Page/Navbar'
import Homepage from './Page/Home'
import Footer from './Page/Footer'
import About from './Page/About';
import Service from './Page/Service';
import Contect from './Page/Contect';
function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Homepage/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/services' element={<Service/>}/>
        <Route path='/contects' element={<Contect/>}/>
      </Routes>
      {<Footer/>}
    </Router>
  )
}

export default App
