const tombol = document.getElementById("tombolSalam");
const pesan = document.getElementById("pesan");
const teksSapaan = "👋 Halo! Semangat terus belajar Git, GitHub, dan Flutter-nya ya!";

let sedangMengetik = false;

tombol.addEventListener("click", function () {
  if (sedangMengetik) return;
  sedangMengetik = true;
  pesan.textContent = "";
  
  let indeks = 0;
  const intervalKetik = setInterval(() => {
    pesan.textContent += teksSapaan.charAt(indeks);
    indeks++;
    
    if (indeks >= teksSapaan.length) {
      clearInterval(intervalKetik);
      sedangMengetik = false;
    }
  }, 40);
});