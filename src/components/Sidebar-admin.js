function Sidebar({ setSelectedMenu }) {
  return (
    <div className="sidebar">
      <h2>E-Library</h2>
      <ul>
        <li onClick={() => setSelectedMenu('dashboard')}>🏠Dashboard</li>
        <li onClick={() => setSelectedMenu('masterdata')}>🕵️Master Data</li>
        <li onClick={() => setSelectedMenu('katalog')}>📚Katalog Buku</li>
        <li onClick={() => setSelectedMenu('laporan')}>📝Laporan Perpustakaan</li>
        <li onClick={() => setSelectedMenu('identitas')}>👤Identitas Aplikasi</li>
        <li onClick={() => setSelectedMenu('pesan')}>🗨️Pesan</li>
      </ul>

      <div
        className="logout-box"
        onClick={() => {
          const confirmed = window.confirm("Yakin mau keluar?");
          if (confirmed) {
            alert("Logout Berhasil");
          }
        }}
      >
        Keluar
      </div>
    </div>
  );
}

export default Sidebar;
