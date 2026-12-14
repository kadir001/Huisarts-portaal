import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button.jsx';
import practicePhoto from '../../assets/huisartsencentrum.jpg';
import '../AuthPage.css';


function Login() {
    const handleSubmit = (event) => {
        event.preventDefault();
        // De login logica
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <section className="auth-card__form-panel" aria-label="Inloggen">
                    <div className="auth-card__form-content">
                        <div className="auth-eyebrow">
                            <span className="auth-eyebrow__dot" aria-hidden="true" />
                            VEILIG &amp; PERSOONLIJK
                        </div>
                        <h1>Fijn dat je er bent.</h1>
                        <p className="auth-intro">Log in op je persoonlijke huisartsportaal.</p>

                        <form className="auth-form" onSubmit={handleSubmit}>
                            <label htmlFor="email">E-mailadres</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="naam@voorbeeld.nl"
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

                            <p className="auth-help">Hulp nodig met inloggen? Neem contact op met je huisartsenpraktijk.</p>
                            <Button type="submit">Inloggen</Button>
                        </form>

                        <p className="auth-switch">
                            <span>Nog geen account?</span>
                            <Link to="/register">Account aanmaken →</Link>
                        </p>
                    </div>
                </section>

                <aside className="auth-card__image-panel" aria-label="Huisartsencentrum">
                    <img src={practicePhoto} alt="Lichte gemeenschappelijke ruimte in een huisartsencentrum" />
                </aside>
            </div>
        </div>
    );
}

export default Login;
