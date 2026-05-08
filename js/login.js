document.addEventListener('DOMContentLoaded', () => {
    if (sessionStorage.getItem('userLogged')) {
        window.location.href = 'Dashboard.html';
    }

    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passInput = document.getElementById('password');

    // Modal logic
    const modalLupa = document.getElementById('modalLupa');
    const modalDaftar = document.getElementById('modalDaftar');
    document.getElementById('lupaBtn').onclick = () => modalLupa.style.display = 'flex';
    document.getElementById('daftarBtn').onclick = () => modalDaftar.style.display = 'flex';
    document.getElementById('closeLupa').onclick = () => modalLupa.style.display = 'none';
    document.getElementById('closeDaftar').onclick = () => modalDaftar.style.display = 'none';
    window.onclick = (e) => { if(e.target === modalLupa) modalLupa.style.display = 'none'; if(e.target === modalDaftar) modalDaftar.style.display = 'none'; };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const password = passInput.value.trim();
        const user = dataPengguna.find(u => u.email === email && u.password === password);
        if (user) {
            sessionStorage.setItem('userLogged', JSON.stringify({ id: user.id, nama: user.nama, email: user.email, role: user.role }));
            window.location.href = 'Dashboard.html';
        } else {
            alert('❌ Email/password yang anda masukkan salah!');
        }
    });
});