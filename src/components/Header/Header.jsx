import { Link } from 'react-router-dom';
import Logo from '../Logo/Logo.jsx';
import LogoutButton from '../LogoutButton/LogoutButton.jsx';
import './Header.css';

function Header() {
    return (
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
    );
}

export default Header;
