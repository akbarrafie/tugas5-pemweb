const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    alert("Selamat datang di Portfolio Akbar Rafie!");
});

const form = document.getElementById("form");

form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Pesan berhasil dikirim!");
    form.reset();
});