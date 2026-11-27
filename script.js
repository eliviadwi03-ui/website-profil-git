const tombol = document.getElementById("tombolSalam");
const pesan = document.getElementById("pesan");

tombol.addEventListener("click", function () {
  pesan.textContent = "👋 Halo! Semangat terus belajar Git, GitHub, dan Flutter-nya ya!";
  
  // Efek animasi teks muncul
  pesan.style.opacity = 0;
  let opacity = 0;
  let timer = setInterval(function () {
    if (opacity >= 1) {
      clearInterval(timer);
    }
    opacity += 0.1;
    pesan.style.opacity = opacity;
  }, 50);
});