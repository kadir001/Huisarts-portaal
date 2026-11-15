import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Logo from './components/Logo.jsx';
import LogoutButton from './components/LogoutButton.jsx';
import Login from './pages/Login.jsx';
import DokterDashboard from './pages/DokterDashboard.jsx';
import Register from './pages/Register.jsx';
import PatientDashboard from './pages/PatientDashboard.jsx';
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
        </nav>

        <LogoutButton />
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<DokterDashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
        </Routes>
      </main>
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
