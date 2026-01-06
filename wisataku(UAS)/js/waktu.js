function tampilkanWaktu() {
    const waktu = new Date();
    document.getElementById("waktu").innerHTML =
        waktu.toLocaleDateString("id-ID") + " | " +
        waktu.toLocaleTimeString("id-ID");
}
setInterval(tampilkanWaktu, 1000);
