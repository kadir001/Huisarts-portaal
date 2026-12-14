import { useState } from 'react';
import DokterDashboard from '../DokterDashboard/DokterDashboard.jsx';
import PatientDashboard from '../PatientDashboard/PatientDashboard.jsx';
import Afspraak from '../../components/Afspraak/Afspraak.jsx';
import Consultatie from '../../components/Consultatie/Consultatie.jsx';
import MedischDossier from '../../components/MedischDossier/MedischDossier.jsx';
import Voorschrift from '../../components/Voorschrift/Voorschrift.jsx';
import './WorkDashboard.css';

const views = [
    { id: 'doctor', label: 'Huisartsdashboard', component: DokterDashboard },
    { id: 'patient', label: 'Patiëntdashboard', component: PatientDashboard },
    { id: 'dossier', label: 'Medisch dossier', component: MedischDossier },
    { id: 'consultation', label: 'Consultatie', component: Consultatie },
    { id: 'appointment', label: 'Afspraak', component: Afspraak },
    { id: 'prescription', label: 'Voorschrift', component: Voorschrift },
];

function WorkDashboard() {
    const [activeViewId, setActiveViewId] = useState('doctor');
    const activeView = views.find((view) => view.id === activeViewId);
    const ActiveComponent = activeView.component;

    return (
        <div className="work-dashboard">
            <nav className="work-dashboard__navigation" aria-label="Werkruimte">
                {views.map((view) => (
                    <button
                        key={view.id}
                        type="button"
                        aria-current={activeViewId === view.id ? 'page' : undefined}
                        onClick={() => setActiveViewId(view.id)}
                    >
                        {view.label}
                    </button>
                ))}
            </nav>

            <ActiveComponent />
        </div>
    );
}

export default WorkDashboard;
