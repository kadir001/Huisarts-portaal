import { useNavigate } from 'react-router-dom';
import './LogoutButton.css';

function LogoutButton({ onLogout }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout?.();
        navigate('/', { replace: true });
    };

    return (
        <button className="logout-button" type="button" onClick={handleLogout}>
            Uitloggen
        </button>
    );
}

export default LogoutButton;
