import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Login from './pages/Login.jsx';
import DokterDashboard from './pages/DokterDashboard.jsx';
import Register from "./pages/Register.jsx";
import PatientDashboard from './pages/PatientDashboard.jsx';


function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Inloggen</Link>
                {' | '}
                <Link to="/dashboard">DokterDashboard bekijken</Link>
                {' | '}
                <Link to="/register">Registerpagina bekijken</Link>
                {' | '}
                <Link to="/patient-dashboard">PatientDashboard bekijken</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<DokterDashboard />} />
                <Route path="/register" element={<Register />} />
                <Route path="/patient-dashboard" element={<PatientDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
