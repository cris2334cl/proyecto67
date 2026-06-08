import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ContactWidget from './components/ContactWidget';
import Home from './pages/Home';
import Register from './pages/Register';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registro" element={<Register />} />
      </Routes>
      <ContactWidget />
      <Footer />
    </>
  );
}

export default App;