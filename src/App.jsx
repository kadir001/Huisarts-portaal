import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Login from './pages/Login.jsx';
import DokterDashboard from './pages/DokterDashboard.jsx';
import Register from "./pages/Register.jsx";


function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Inloggen</Link>
                {' | '}
                <Link to="/dashboard">DokterDashboard bekijken</Link>
                {' | '}
                <Link to="/register">Registerpagina bekijken</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<DokterDashboard />} />
                <Route path="/register" element={<Register />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;