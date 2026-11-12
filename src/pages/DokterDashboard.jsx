import './huisartsdashboard.css';

function HuisartsDashboard() {
    const patients = [
        { id: 1, name: 'Sam Jansen', dateOfBirth: '12-05-1985' },
        { id: 2, name: 'Alex de Vries', dateOfBirth: '03-11-1992' },
        { id: 3, name: 'Robin Bakker', dateOfBirth: '21-08-1976' },
    ];

    const appointments = [
        { id: 1, time: '09:00', patient: 'Sam Jansen', type: 'Controle' },
        { id: 2, time: '09:30', patient: 'Alex de Vries', type: 'Consult' },
        { id: 3, time: '10:15', patient: 'Robin Bakker', type: 'Telefonisch overleg' },
    ];

    return (
        <main className="dashboard">
            <h1>Huisartsdashboard</h1>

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

            <section className="dashboard-section" aria-labelledby="appointments-heading">
                <h2 id="appointments-heading">Afspraken vandaag</h2>

                <ul className="appointment-list">
                    {appointments.map((appointment) => (
                        <li key={appointment.id} className="appointment-card">
                            <time>{appointment.time}</time>
                            <span>{appointment.patient}</span>
                            <span>{appointment.type}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}

export default HuisartsDashboard;