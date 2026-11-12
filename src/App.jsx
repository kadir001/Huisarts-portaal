import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Login from './Login';
import HuisartsDashboard from './HuisartsDashboard';

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Inloggen</Link>
                {' | '}
                <Link to="/dashboard">Huisartsdashboard bekijken</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<HuisartsDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;