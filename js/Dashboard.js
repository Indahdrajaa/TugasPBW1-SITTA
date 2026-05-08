document.addEventListener("DOMContentLoaded", () => {
  const userStr = sessionStorage.getItem("userLogged");
  if (!userStr) {
    window.location.href = "Index.html";
    return;
  }
  const user = JSON.parse(userStr);

  // Greeting
  const hour = new Date().getHours();
  let greeting = "";
  if (hour >= 5 && hour < 12) greeting = "Selamat Pagi 🌅";
  else if (hour >= 12 && hour < 15) greeting = "Selamat Siang ☀️";
  else if (hour >= 15 && hour < 18) greeting = "Selamat Sore 🌇";
  else greeting = "Selamat Malam 🌙";
  const greetingEl = document.getElementById("greetingText");
  if (greetingEl) greetingEl.innerHTML = `${greeting}, ${user.nama}!`;

  // Panel
  const panel = document.getElementById("dynamicPanel");
  const panelTitle = document.getElementById("panelTitle");
  const panelContent = document.getElementById("panelContent");
  const closePanel = document.getElementById("closePanel");
  if (closePanel) closePanel.onclick = () => (panel.style.display = "none");

  function showPanel(title, html) {
    panelTitle.innerText = title;
    panelContent.innerHTML = html;
    panel.style.display = "block";
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Monitoring
  const monitoringLink = document.getElementById("monitoringLink");
  if (monitoringLink) {
    monitoringLink.addEventListener("click", (e) => {
      e.preventDefault();
      let html = `
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>No DO</th>
                <th>Mahasiswa</th>
                <th>Status</th>
                <th>Ekspedisi</th>
                <th>Tgl Kirim</th>
              </tr>
            </thead>
            <tbody>`;
      for (let doNum in dataTracking) {
        const d = dataTracking[doNum];
        html += `
          <tr>
            <td><strong>${d.nomorDO}</strong></td>
            <td>${d.nama}</td>
            <td><span class="status-badge">${d.status}</span></td>
            <td>${d.ekspedisi}</td>
            <td>${d.tanggalKirim}</td>
          </tr>`;
      }
      html += `</tbody></table></div>`;
      showPanel("Monitoring Progress DO Bahan Ajar", html);
    });
  }

  // Rekap
  const rekapLink = document.getElementById("rekapLink");
  if (rekapLink) {
    rekapLink.addEventListener("click", (e) => {
      e.preventDefault();
      let html = `
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Kode Barang</th>
                <th>Nama Barang</th>
                <th>Stok</th>
              </tr>
            </thead>
            <tbody>`;
      dataBahanAjar.forEach((b) => {
        html += `
          <tr>
            <td><code>${b.kodeBarang}</code></td>
            <td>${b.namaBarang}</td>
            <td><strong>${b.stok}</strong></td>
          </tr>`;
      });
      html += `</tbody></table></div>`;
      showPanel("Rekap Bahan Ajar", html);
    });
  }

  // Histori
  const historiLink = document.getElementById("historiLink");
  if (historiLink) {
    historiLink.addEventListener("click", (e) => {
      e.preventDefault();
      let html = `
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>No DO</th>
                <th>Nama Mahasiswa</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>`;
      for (let doNum in dataTracking) {
        const t = dataTracking[doNum];
        html += `
          <tr>
            <td><strong>${t.nomorDO}</strong></td>
            <td>${t.nama}</td>
            <td><span class="status-badge">${t.status}</span></td>
            <td>${t.total}</td>
          </tr>`;
      }
      html += `</tbody></table></div>
               <p style="margin-top:12px; font-size:0.85rem; opacity:0.7;"><em>* Data berdasarkan DO pengiriman terbaru</em></p>`;
      showPanel("Histori Transaksi Bahan Ajar", html);
    });
  }

  // Logout
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.onclick = () => {
      sessionStorage.clear();
      window.location.href = "Index.html";
    };
  }
});
