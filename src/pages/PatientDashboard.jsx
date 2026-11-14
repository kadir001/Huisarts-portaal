import './PatientDashboard.css';

function PatientDashboard() {
    return (
        <main className="patient-dashboard">
            <header className="patient-dashboard__header">
                <p className="patient-dashboard__eyebrow">Huisartsportaal</p>
                <h1>Welkom terug</h1>
                <p>Hier vind je een handig overzicht van je zorg.</p>
            </header>

            <div className="patient-dashboard__grid">
                <section className="patient-dashboard__card" aria-labelledby="patient-appointments-heading">
                    <div className="patient-dashboard__card-heading">
                        <div>
                            <p className="patient-dashboard__eyebrow">Overzicht</p>
                            <h2 id="patient-appointments-heading">Afspraken</h2>
                        </div>
                        <span className="patient-dashboard__badge">Binnenkort</span>
                    </div>
                    <p className="patient-dashboard__muted">
                        Je afspraken verschijnen hier. Je kunt straks ook de details en datum bekijken.
                    </p>
                    <div className="patient-dashboard__empty-state">
                        <span className="patient-dashboard__calendar-icon" aria-hidden="true">▦</span>
                        <p>Er zijn nog geen afspraken om te tonen.</p>
                    </div>
                </section>

                <section className="patient-dashboard__card patient-dashboard__record" aria-labelledby="patient-record-heading">
                    <div className="patient-dashboard__record-icon" aria-hidden="true">+</div>
                    <p className="patient-dashboard__eyebrow">Persoonlijk en veilig</p>
                    <h2 id="patient-record-heading">Medisch dossier</h2>
                    <p className="patient-dashboard__muted">
                        Bekijk straks je medische gegevens en informatie van je huisarts.
                    </p>
                    <button className="patient-dashboard__button" type="button" disabled>
                        Medisch dossier bekijken
                    </button>
                    <span className="patient-dashboard__button-note">Deze functie is nog in ontwikkeling.</span>
                </section>
            </div>
        </main>
    );
}

export default PatientDashboard;
