import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import LakeParadisePage from './pages/LakeParadisePage';
import BeachParadisePage from './pages/BeachParadisePage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lake-paradise" element={<LakeParadisePage />} />
        <Route path="/beach-paradise" element={<BeachParadisePage />} />
      </Routes>
    </Router>
  );
}

export default App;
