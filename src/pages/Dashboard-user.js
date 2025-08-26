import Sidebar from '../components/Sidebar-user';
import Header from '../components/Header';

function Dashboard() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <Header />
      </div>
    </div>
  );
}

export default Dashboard;
