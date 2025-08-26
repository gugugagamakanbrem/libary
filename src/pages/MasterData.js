import TabelAdministrator from "../components/TabelAdministrator";
import TabelAnggota from "../components/TabelAnggota";
import TabelPenerbit from "../components/TabelPenerbit";
import TabelPeminjaman from "../components/TabelPeminjaman";
import TabelBuku from "../components/TabelBuku";

function MasterData() {
  return (
    <div className="space-y-6">
      <TabelAdministrator />
      <TabelAnggota />
      <TabelPenerbit />
      <TabelPeminjaman />
      <TabelBuku />
    </div>
  );
}

export default MasterData;
