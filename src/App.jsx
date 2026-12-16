import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Login from './pages/Login/Login.jsx';
import DokterDashboard from './pages/DokterDashboard/DokterDashboard.jsx';
import Register from './pages/Register/Register.jsx';
import PatientDashboard from './pages/PatientDashboard/PatientDashboard.jsx';
import WorkDashboard from './pages/WorkDashboard/WorkDashboard.jsx';
import SiteFooter from './components/SiteFooter/SiteFooter.jsx';
import './App.css';

function AppLayout() {
  return (
    <>
      <Header />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<WorkDashboard />}>
            <Route path="/dashboard" element={<DokterDashboard />} />
            <Route path="/patient-dashboard" element={<PatientDashboard />} />
          </Route>
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
