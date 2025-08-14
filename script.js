document.addEventListener('DOMContentLoaded', () => {
  // Fungsionalitas Carousel
  const carouselItems = document.querySelectorAll('.carousel-item');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');
  let currentIndex = 0;

  function showSlide(index) {
    carouselItems.forEach((item, i) => {
      item.classList.remove('active');
      if (i === index) {
        item.classList.add('active');
      }
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % carouselItems.length;
    showSlide(currentIndex);
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
    showSlide(currentIndex);
  }

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  // Auto-play carousel
  setInterval(nextSlide, 5000); // Ganti slide setiap 5 detik

  // Fungsionalitas Form Pendaftaran
  const registrationForm = document.getElementById('registration-form');
  registrationForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Mencegah form dari reload halaman

    // Ambil data form
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const kursus = document.getElementById('kursus').value;

    // Validasi sederhana
    if (nama && email && phone && kursus) {
      // Lakukan sesuatu dengan data form, misalnya kirim ke server
      // Contoh: Tampilkan alert
      alert(`Pendaftaran berhasil!\nNama: ${nama}\nEmail: ${email}\nKursus: ${kursus}`);

      // Reset form
      registrationForm.reset();
    } else {
      alert('Mohon lengkapi semua data pendaftaran.');
    }
  });
});

// Tambahkan kode ini di bagian bawah script.js

// Animasi Fade-in saat scroll
const clientLogos = document.querySelectorAll('.client-logo');
const observerOptions = {
  root: null,
  threshold: 0.2, // Mulai animasi saat 20% elemen terlihat
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeIn 1s ease-in-out';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

clientLogos.forEach((logo) => {
  observer.observe(logo);
});
