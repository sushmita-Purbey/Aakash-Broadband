import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import 'animate.css';
import './App.css';

import Navigation from './components/Navigation'; // Assuming this is your Navigation component

import AboutUs from "./components/AboutUs";
import OurPlans from "./components/OurPlans";
import Include from "./components/Include";
import Future from "./components/Future";
import Explore from "./components/Explore";
import Contact from "./components/Contact";
import LastContent from "./components/LastContent";
import Footer from "./components/Footer";
import MainPage from "./components/MainPage";

const App = () => {
  return (
    <Router>
      {/* Navigation component is always rendered */}
      <Navigation />
      
      {/* Defining the Routes */}
      <Routes>
        {/* Home page route */}
        <Route path="/" element={<MainPage/>} />
        
        {/* About Us page route */}
        <Route path="/about" element={<AboutUs />}/>
        
        
        {/* Our Plans page route */}
        <Route path="/plans" element={<OurPlans />} />
        
        {/* Include section */}
        <Route path="/include" element={<Include />} />
        
        {/* Future section */}
        <Route path="/future" element={<Future />} />
        
        {/* Explore section */}
        <Route path="/explore" element={<Explore />} />
        
        {/* Contact page route */}
        <Route path="/contact" element={<Contact />} />
        
        {/* Last Content section */}
        <Route path="/last-content" element={<LastContent />} />
        

       
      </Routes>


      {/* Footer section */}
      
      <Footer />
    </Router>
  );
};

export default App;
