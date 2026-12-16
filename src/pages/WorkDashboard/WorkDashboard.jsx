import { Outlet } from 'react-router-dom';
import './WorkDashboard.css';

function WorkDashboard() {
    return (
        <div className="work-dashboard">
            <Outlet />
        </div>
    );
}

export default WorkDashboard;
