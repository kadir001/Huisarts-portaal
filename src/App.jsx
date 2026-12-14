import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Logo from './components/Logo/Logo.jsx';
import LogoutButton from './components/LogoutButton/LogoutButton.jsx';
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
      <header className="site-header">
        <Link className="site-header__brand" to="/" aria-label="Huisartsportaal, naar inloggen">
          <Logo />
        </Link>

        <nav className="main-navigation" aria-label="Hoofdnavigatie">
          <Link to="/">Inloggen</Link>
          <Link to="/dashboard">Dokterdashboard</Link>
          <Link to="/register">Registreren</Link>
          <Link to="/patient-dashboard">Patiëntdashboard</Link>
          <Link to="/werkruimte">Werkruimte</Link>
        </nav>

        <LogoutButton />
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<DokterDashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route path="/werkruimte" element={<WorkDashboard />} />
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
