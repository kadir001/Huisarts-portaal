import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Login from './pages/Login.jsx';
import DokterDashboard from './pages/DokterDashboard.jsx';

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Inloggen</Link>
                {' | '}
                <Link to="/dashboard">DokterDashboard bekijken</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<DokterDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;