const tombol = document.getElementById("tombolSalam");
const pesan = document.getElementById("pesan");
const teksSapaan = "📚 Halo! Semangat terus belajar coding dan literasi RPL-nya ya! 💻";

let sedangMengetik = false;

// Efek Ketik Teks Saat Tombol Diklik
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

// Generator Otomatis Emoji Bergerak Bertema Buku & RPL di Background
const emojiList = ["📚", "📖", "💻", "🎓", "✏️", "📝", "</>"];
const container = document.getElementById("emojiContainer");

function buatEmoji() {
  const span = document.createElement("span");
  span.className = "floating-emoji";
  span.textContent = emojiList[Math.floor(Math.random() * emojiList.length)];
  
  // Posisi dan kecepatan acak
  span.style.left = Math.random() * 100 + "vw";
  span.style.animationDuration = (Math.random() * 5 + 4) + "s";
  span.style.fontSize = (Math.random() * 14 + 16) + "px";
  
  container.appendChild(span);

  // Hapus elemen setelah selesai animasi agar tidak berat
  setTimeout(() => {
    span.remove();
  }, 9000);
}

// Munculkan emoji baru setiap 400 milidetik
setInterval(buatEmoji, 400);