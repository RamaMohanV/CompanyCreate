import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import Navbar from './components/Navbar';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Jobs from './components/Jobs';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Navbar/>

      <div id="home" className="home section"><Home/></div>
      <div id="about" className="about section"><About/></div>
      <div id="services" className="services section"><Services/></div>
      <div id="contact" className="contact section"><Contact/></div>
      <div id="jobs" className="jobs section"><Jobs/></div>

      <Footer/>
    </div>
  );
}

export default App;
