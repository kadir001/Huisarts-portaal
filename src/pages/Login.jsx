import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import './Login.css';


function Login() {
    const handleSubmit = (event) => {
        event.preventDefault();
        // De login logica
    };

    return (<>

        <main className="login-page">
            <section className="login-card">
                <h1>Inloggen</h1>
                <p>Log in op het huisartsportaal.</p>

                <form className="login-form" onSubmit={handleSubmit}>
                    <label htmlFor="email">E-mailadres</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Wachtwoord</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                    />

                    <Button type="submit">Inloggen</Button>
                </form>

                <p className="register-link">
                    Nog geen account? <Link to="/register">Account aanmaken</Link>
                </p>
            </section>
        </main></>
    );
}

export default Login;
