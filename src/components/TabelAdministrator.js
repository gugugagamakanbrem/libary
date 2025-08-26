import React from "react";
import "./TabelAdmin.css"; // atau bisa bikin css khusus

function TabelAdministrator() {
  return (
    <div className="masterdata-container">
      <h2>Data Administrator</h2>
      <p className="date-info">Sunday, 28 June 1945</p>

      <div className="table-header">
        <h3>Data Administrator</h3>
        <button className="btn-add">+ Tambah Administrator</button>
      </div>

      <div className="table-responsive">
        <table className="table-master">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Lengkap</th>
              <th>Nama Pengguna</th>
              <th>Kata Sandi</th>
              <th>Terakhir Login</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Rahmat Bengkel</td>
              <td>Rahmat</td>
              <td>pepepopo321</td>
              <td>10-10-2010</td>
              <td>
                <button className="btn-edit">✏️</button>
                <button className="btn-delete">🗑️</button>
              </td>
            </tr>
            <tr>
              <td>2</td>
              <td>Bambang Terombang Ambing</td>
              <td>Bambang</td>
              <td>fufufafa123</td>
              <td>12-12-2012</td>
              <td>
                <button className="btn-edit">✏️</button>
                <button className="btn-delete">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <div className="pagination">
          <button className="btn-page">Sebelumnya</button>
          <button className="btn-page active">1</button>
          <button className="btn-page">Selanjutnya</button>
        </div>
      </div>
    </div>
  );
}

export default TabelAdministrator;
