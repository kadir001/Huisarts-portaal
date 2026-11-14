import { useState } from 'react';
import './Register.css';


function Register({ onLogin }) {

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

    const handleChange = (event) => {
        setError('');
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const [error, setError] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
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
            setError('Het wachtwoord moet minimaal 8 tekens bevatten, waaronder één hoofdletter en één cijfer.');
            return;
        }
        if (!formData.dateOfBirth) {
            setError('Vul je geboortedatum in.');
            return;
        }
    };



    return (
        <>
            <h1>Account aanmaken</h1>
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">E-mailadres</label>
                <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    name="email"
                    required
                />

                <label htmlFor="password">Wachtwoord</label>
                <input type="password"
                       id="password"
                       name="password"
                       value={formData.password}
                       onChange={handleChange}
                       required />

                <label htmlFor="firstName">Voornaam</label>
                <input type="text"
                       id="firstName"
                       name="firstName"
                       value={formData.firstName}
                       onChange={handleChange}
                       required />

                <label htmlFor="lastName">Achternaam</label>
                <input type="text"
                       id="lastName"
                       name="lastName"
                       value={formData.lastName}
                       onChange={handleChange}
                       required />

                <label htmlFor="dateOfBirth">Geboortedatum</label>
                <input type="date"
                       id="dateOfBirth"
                       name="dateOfBirth"
                       value={formData.dateOfBirth}
                       onChange={handleChange}
                       required />

                <label htmlFor="gender">Geslacht</label>
                <select id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required >
                    <option value="">Selecteer</option>
                    <option value="male">Man</option>
                    <option value="female">Vrouw</option>
                    <option value="other">Anders</option>
                </select>

                <label htmlFor="phone">Telefoonnummer</label>
                <input id="phone" type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required />

                <label htmlFor="street">Straat</label>
                <input id="street" type="text"
                name="street"
                value={formData.street}
                onChange={handleChange}
                required />

                <label htmlFor="houseNumber">Huisnummer</label>
                <input id="houseNumber" type="text"
                name="houseNumber"
                value={formData.houseNumber}
                onChange={handleChange}
                required/>

                <label htmlFor="postalCode">Postcode</label>
                <input id="postalCode" type="text"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                required/>

                <label htmlFor="city">Woonplaats</label>
                <input id="city" type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required />

                <button type="submit">Account aanmaken</button>
            </form>

            <button
                className="back-button"
                type="button"
                onClick={onLogin}
            >
                ← Terug naar inloggen
            </button>
        </>
    );
}

export default Register;