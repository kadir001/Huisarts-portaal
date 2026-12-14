import './DokterDashboard.css';
import PatientOverview from '../../components/PatientOverview/PatientOverview.jsx';
import AppointmentsCard from '../../components/AppointmentsCard/AppointmentsCard.jsx';
import patients from '../../data/patients.json';

function DokterDashboard() {
    const appointments = [
        { id: 1, time: '09:00', patient: 'Sam Jansen', type: 'Controle' },
        { id: 2, time: '09:30', patient: 'Alex de Vries', type: 'Consult' },
        { id: 3, time: '10:15', patient: 'Robin Bakker', type: 'Telefonisch overleg' },
    ];

    return (
        <main className="dashboard">
            <h1>DokterDashboard</h1>

            <PatientOverview patients={patients} />
            <AppointmentsCard appointments={appointments} />
        </main>
    );
}

export default DokterDashboard;
