document.addEventListener('DOMContentLoaded', () => {
    if (!sessionStorage.getItem('userLogged')) window.location.href = 'Index.html';
    
    const tbody = document.getElementById('stokBody');
    const modal = document.getElementById('modalTambah');
    const closeModal = document.querySelector('.close-modal');
    const tambahBtn = document.getElementById('tambahStokBtn');
    
    function renderTable() {
        tbody.innerHTML = '';
        dataBahanAjar.forEach((item) => {
            const row = tbody.insertRow();
            // Kolom Cover
            const cellCover = row.insertCell(0);
            const img = document.createElement('img');
            img.src = item.cover;
            img.alt = item.namaBarang;
            img.className = 'cover-img';
            img.onerror = () => { img.src = 'https://via.placeholder.com/60?text=No+Image'; };
            cellCover.appendChild(img);
            // Kolom data lainnya
            row.insertCell(1).innerText = item.kodeLokasi;
            row.insertCell(2).innerText = item.kodeBarang;
            row.insertCell(3).innerText = item.namaBarang;
            row.insertCell(4).innerText = item.jenisBarang;
            row.insertCell(5).innerText = item.edisi;
            row.insertCell(6).innerText = item.stok;
        });
    }
    
    renderTable();
    
    tambahBtn.onclick = () => modal.style.display = 'flex';
    closeModal.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };
    
    document.getElementById('formTambahStok').addEventListener('submit', (e) => {
        e.preventDefault();
        const newItem = {
            kodeLokasi: document.getElementById('kodeLokasi').value,
            kodeBarang: document.getElementById('kodeBarang').value,
            namaBarang: document.getElementById('namaBarang').value,
            jenisBarang: document.getElementById('jenisBarang').value,
            edisi: document.getElementById('edisi').value,
            stok: parseInt(document.getElementById('stok').value) || 0,
            cover: document.getElementById('coverUrl').value || '../img/default.jpg'
        };
        dataBahanAjar.push(newItem);
        renderTable();
        modal.style.display = 'none';
        alert('✅ Baris stok baru berhasil ditambahkan!');
        e.target.reset();
    });
});