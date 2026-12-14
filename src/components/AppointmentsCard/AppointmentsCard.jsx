function AppointmentsCard({ appointments }) {
    return (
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
    );
}

export default AppointmentsCard;
