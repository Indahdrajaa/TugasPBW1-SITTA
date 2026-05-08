document.addEventListener('DOMContentLoaded', () => {
    if (!sessionStorage.getItem('userLogged')) window.location.href = 'Index.html';
    
    const cariBtn = document.getElementById('cariBtn');
    const doInput = document.getElementById('doNumber');
    const resultDiv = document.getElementById('resultTracking');
    
    function renderTracking(doNum) {
        const found = dataTracking[doNum];
        if (!found) {
            resultDiv.innerHTML = `<div class="alert-danger">❌ Nomor DO ${doNum} tidak ditemukan.</div>`;
            resultDiv.style.display = 'block';
            return;
        }
        let timelineHtml = '<div class="timeline">';
        found.perjalanan.forEach(p => {
            timelineHtml += `<div class="timeline-item"><strong>📅 ${p.waktu}</strong><br>${p.keterangan}</div>`;
        });
        timelineHtml += '</div>';
        const progressStatus = found.status === 'Dikirim' ? '🚚 Sedang dikirim' : (found.status === 'Dalam Perjalanan' ? '✈️ Dalam Perjalanan' : found.status);
        resultDiv.innerHTML = `
            <h3>📄 Detail Pengiriman DO: ${found.nomorDO}</h3>
            <p><strong>Nama Mahasiswa:</strong> ${found.nama}</p>
            <p><strong>Status:</strong> <span class="status-badge">${progressStatus}</span></p>
            <p><strong>Ekspedisi:</strong> ${found.ekspedisi} | <strong>Tgl Kirim:</strong> ${found.tanggalKirim}</p>
            <p><strong>Jenis Paket (Kode):</strong> ${found.paket} | <strong>Total Bayar:</strong> ${found.total}</p>
            <hr><h4>🗺️ Riwayat Perjalanan</h4>
            ${timelineHtml}
        `;
        resultDiv.style.display = 'block';
    }
    
    cariBtn.onclick = () => {
        const doNum = doInput.value.trim();
        if (!doNum) alert('Masukkan nomor DO terlebih dahulu!');
        else renderTracking(doNum);
    };
});