
import './App.css'
import Navbar from './components/Navbar'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductListing from './components/ProductListing';
import Home from './components/Homepage';
import Footer from './components/Footer';

function App() {


  return (
    <>
 <Router>
      <Navbar />
      <div className='mt-16'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productListing" element={<ProductListing />} />
        </Routes>
      </div>
      <Footer />
    </Router>
    </>
  )
}

export default App
