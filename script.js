// Tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scroll
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Expand Card
const expandButtons = document.querySelectorAll('.expand-btn');
expandButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const content = btn.nextElementSibling;
    if(content.style.maxHeight) {
      content.style.maxHeight = null;
      btn.textContent = "Lihat Detail";
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      btn.textContent = "Tutup Detail";
    }
  });
});
