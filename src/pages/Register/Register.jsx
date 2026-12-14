import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import practicePhoto from '../../assets/huisartsencentrum.jpg';
import '../AuthPage.css';
import './Register.css';

function Registratie() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: '',
        phone: '',
        street: '',
        houseNumber: '',
        postalCode: '',
        city: '',
    });

    const [error, setError] = useState('');
    const [registrationMessage, setRegistrationMessage] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;
        setError('');
        setRegistrationMessage('');

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setError('');
        setRegistrationMessage('');

        if (!formData.firstName.trim()) {
            setError('Vul je voornaam in.');
            return;
        }

        if (!formData.lastName.trim()) {
            setError('Vul je achternaam in.');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Vul een geldig e-mailadres in.');
            return;
        }

        const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!passwordRegex.test(formData.password)) {
            setError(
                'Het wachtwoord moet minimaal 8 tekens bevatten, waaronder één hoofdletter en één cijfer.'
            );
            return;
        }

        if (!formData.dateOfBirth) {
            setError('Vul je geboortedatum in.');
            return;
        }

        setRegistrationMessage(
            'Zelf registreren is momenteel niet mogelijk. Vraag een beheerder om een account.'
        );
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <section className="auth-card__form-panel" aria-label="Account registreren">
                    <div className="auth-card__form-content">
                        <button
                            className="auth-back-button"
                            type="button"
                            onClick={() => navigate('/')}
                        >
                            ← Terug naar inloggen
                        </button>

                        <div className="auth-eyebrow">
                            <span className="auth-eyebrow__dot" aria-hidden="true" />
                            PATIËNTENPORTAAL
                        </div>
                        <h1>Account aanmaken.</h1>
                        <p className="auth-intro">
                            Vul je gegevens in om een patiëntaccount aan te maken.
                        </p>

                        {error && <p className="auth-message" role="alert">{error}</p>}
                        {registrationMessage && (
                            <p className="auth-message" role="alert">{registrationMessage}</p>
                        )}

                        <form className="auth-form auth-form--register" onSubmit={handleSubmit}>
                            <label htmlFor="firstName">Voornaam</label>
                            <input
                                id="firstName"
                                name="firstName"
                                type="text"
                                value={formData.firstName}
                                onChange={handleChange}
                                autoComplete="given-name"
                                required
                            />

                            <label htmlFor="lastName">Achternaam</label>
                            <input
                                id="lastName"
                                name="lastName"
                                type="text"
                                value={formData.lastName}
                                onChange={handleChange}
                                autoComplete="family-name"
                                required
                            />

                            <label htmlFor="dateOfBirth">Geboortedatum</label>
                            <input
                                id="dateOfBirth"
                                name="dateOfBirth"
                                type="date"
                                value={formData.dateOfBirth}
                                onChange={handleChange}
                                autoComplete="bday"
                                required
                            />

                            <label htmlFor="gender">Geslacht</label>
                            <select
                                id="gender"
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Selecteer</option>
                                <option value="male">Man</option>
                                <option value="female">Vrouw</option>
                                <option value="other">Anders</option>
                            </select>

                            <label htmlFor="email">E-mailadres</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="naam@voorbeeld.nl"
                                autoComplete="email"
                                required
                            />

                            <label htmlFor="phone">Telefoonnummer</label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                autoComplete="tel"
                                required
                            />

                            <label htmlFor="street">Straat</label>
                            <input
                                id="street"
                                name="street"
                                type="text"
                                value={formData.street}
                                onChange={handleChange}
                                autoComplete="address-line1"
                                required
                            />

                            <label htmlFor="houseNumber">Huisnummer</label>
                            <input
                                id="houseNumber"
                                name="houseNumber"
                                type="text"
                                value={formData.houseNumber}
                                onChange={handleChange}
                                required
                            />

                            <label htmlFor="postalCode">Postcode</label>
                            <input
                                id="postalCode"
                                name="postalCode"
                                type="text"
                                value={formData.postalCode}
                                onChange={handleChange}
                                autoComplete="postal-code"
                                required
                            />

                            <label htmlFor="city">Woonplaats</label>
                            <input
                                id="city"
                                name="city"
                                type="text"
                                value={formData.city}
                                onChange={handleChange}
                                autoComplete="address-level2"
                                required
                            />

                            <label htmlFor="password">Wachtwoord</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="new-password"
                                required
                            />

                            <button className="button" type="submit">Account aanmaken</button>
                        </form>

                        <p className="auth-switch">
                            <span>Heb je al een account?</span>
                            <Link to="/">Inloggen →</Link>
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

export default Registratie;
