import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AccessibilityProvider } from './context/AccessibilityContext';
import Home from './pages/Home';
import Features from './pages/Features';
import Map from './pages/Map';
import LiveCaptions from './pages/LiveCaptions';
import AccessibilityPlan from './pages/AccessibilityPlan';
import QuietZones from './pages/QuietZones';
import About from './pages/About';
import HelpRequest from './pages/HelpRequest';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <AccessibilityProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/features" element={<Features />} />
              <Route path="/map" element={<Map />} />
              <Route path="/captions" element={<LiveCaptions />} />
              <Route path="/plan" element={<AccessibilityPlan />} />
              <Route path="/quiet-zones" element={<QuietZones />} />
              <Route path="/help" element={<HelpRequest />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AccessibilityProvider>
  );
}

export default App;
