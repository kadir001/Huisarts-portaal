function Register({ onLogin }) {
    return (
        <>
            <h1>Account aanmaken</h1>

            <form>
                <label htmlFor="email">E-mailadres</label>
                <input id="email" type="email" />

                <label htmlFor="password">Wachtwoord</label>
                <input id="password" type="password" />

                <label htmlFor="lastName">Achternaam</label>
                <input id="lastName" type="text" />

                <label htmlFor="dateOfBirth">Geboortedatum</label>
                <input id="dateOfBirth" type="date" />

                <label htmlFor="gender">Geslacht</label>
                <select id="gender">
                    <option value="">Selecteer</option>
                    <option value="male">Man</option>
                    <option value="female">Vrouw</option>
                    <option value="other">Anders</option>
                </select>

                <label htmlFor="phone">Telefoonnummer</label>
                <input id="phone" type="tel" />

                <label htmlFor="street">Straat</label>
                <input id="street" type="text" />

                <label htmlFor="houseNumber">Huisnummer</label>
                <input id="houseNumber" type="text" />

                <label htmlFor="postalCode">Postcode</label>
                <input id="postalCode" type="text" />

                <label htmlFor="city">Woonplaats</label>
                <input id="city" type="text" />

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