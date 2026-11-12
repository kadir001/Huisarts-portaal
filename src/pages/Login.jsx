import Button from '../components/Button';

function Login() {
    const handleSubmit = (event) => {
        event.preventDefault();
        // De login logica
    };

    return (
        <main>
            <h1>Inloggen</h1>

            <form onSubmit={handleSubmit}>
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
        </main>
    );
}

export default Login;