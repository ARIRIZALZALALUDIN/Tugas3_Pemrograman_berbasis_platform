// Nilai yang akan dikonversi
let nilai = 85;

// Fungsi konversi nilai angka ke huruf
function konversiNilai(nilai) {
    if (nilai >= 80 && nilai <= 100) {
        return 'A';
    } else if (nilai >= 70 && nilai < 80) {
        return 'B';
    } else if (nilai >= 60 && nilai < 70) {
        return 'C';
    } else if (nilai >= 50 && nilai < 60) {
        return 'D';
    } else if (nilai < 50 && nilai >= 0) {
        return 'E';
    } else {
        return 'Nilai tidak valid';
    }
}

// Tampilkan hasil konversi ke konsol
console.log("Nilai angka:", nilai);
console.log("Konversi huruf:", konversiNilai(nilai));