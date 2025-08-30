document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const outputDiv = document.getElementById('formOutput');
    const btn = document.getElementById("menu-toggle");
    const menu = document.getElementById("menu");

    
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = form.name.value.trim();
        const dob = form.dob.value;
        const gender = form.gender.value;
        const message = form.message.value.trim();

        if(!name || !dob || !gender || !message) {
            alert('Mohon lengkapi semua kolom!');
            return;
        }

        // Tampilkan waktu sekarang dalam format yang sama di gambar (GMT+7)
        const now = new Date();
        const options = { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit', 
            hour12: false, 
            timeZone: 'Asia/Jakarta' 
        };
        const currentTime = now.toLocaleString('en-US', options);

        // Tampilkan output sesuai layout gambar
        const outputText = 
            `Current time : ${currentTime} GMT+0700\n` +
            `Nama : ${name}\n` +
            `Tanggal Lahir : ${dob}\n` +
            `Jenis Kelamin : ${gender}\n` +
            `Pesan : \n${message}\n\n` +
            'Pesan : Lagi belajar buat Website';

        outputDiv.textContent = outputText;

        // Optionally reset form
        // form.reset();
    });
});
