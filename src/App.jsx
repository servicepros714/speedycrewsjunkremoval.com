import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import MinimalHeader from './components/MinimalHeader.jsx';
import Footer from './components/Footer.jsx';
import MobileCallBar from './components/MobileCallBar.jsx';
import HomePage from './pages/HomePage.jsx';
import EstimatePage from './pages/EstimatePage.jsx';
import ContactPage from './pages/ContactPage.jsx';

function App() {
  const location = useLocation();
  const isEstimateRoute = location.pathname.startsWith('/get-estimate');

  return (
    <>
      {isEstimateRoute ? <MinimalHeader /> : <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/get-estimate" element={<EstimatePage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      {!isEstimateRoute && <Footer />}
      {!isEstimateRoute && <MobileCallBar />}
    </>
  );
}

export default App;
