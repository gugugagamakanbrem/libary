import { useState } from 'react';
import Sidebar from '../components/Sidebar-admin';
import Header from '../components/Header';
import InfoCard from '../components/Infocard';
import MasterData from '../components/TabelAdministrator'; // Tambahkan ini

function Dashboard() {
  const [selectedMenu, setSelectedMenu] = useState('dashboard'); // Tambah state menu

  // Tampilan utama di tengah
  const renderContent = () => {
    if (selectedMenu === 'dashboard') {
      return (
        <div className="card-container">
          <InfoCard title="Anggota" count={2} />
          <InfoCard title="Buku" count={3} />
          <InfoCard title="Peminjaman" count={1} />
          <InfoCard title="Pengembalian" count={1} />
        </div>
      );
    } else if (selectedMenu === 'masterdata') {
      return <MasterData />;
    } else {
      return <div style={{ padding: 20 }}>Menu belum dibuat</div>;
    }
  };

  return (
    <div className="dashboard-container">
      {/* Kirim fungsi ke Sidebar */}
      <Sidebar setSelectedMenu={setSelectedMenu} />
      <div className="dashboard-main">
        <Header />
        {renderContent()}
      </div>
    </div>
  );
}

export default Dashboard;
