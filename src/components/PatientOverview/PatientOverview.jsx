function PatientOverview({ patients }) {
    return (
        <section className="dashboard-section" aria-labelledby="patients-heading">
            <h2 id="patients-heading">Patiënten</h2>

            <ul className="patient-list">
                {patients.map((patient) => (
                    <li key={patient.id} className="patient-card">
                        <h3>{patient.name}</h3>
                        <p>Geboortedatum: {patient.dateOfBirth}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default PatientOverview;
