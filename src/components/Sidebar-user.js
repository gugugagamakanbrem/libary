function Sidebar() {
    return (
      <div className="sidebar">
        <h2>E-Library</h2>
        <ul>
          <li>🏠Dashboard</li>
          <li>🔁Peminjaman Buku</li>
          <li>🔄️Pengembalian Buku</li>
          <li>🗨️Pesan</li>
          <li>👤Profil</li>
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
  