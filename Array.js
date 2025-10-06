// Array berisi nama 5 mahasiswa
let mahasiswa = ["Ali", "Budi", "Citra", "Dani", "Eka"];

// 1. Menampilkan semua nama menggunakan looping
console.log("Nama Mahasiswa Sebelum Dimodifikasi:");
for (let i = 0; i < mahasiswa.length; i++) {
    console.log(mahasiswa[i]);
}

// 2. Menambahkan 1 nama baru ke array menggunakan push()
mahasiswa.push("Fajar");

// 3. Menghapus nama pertama menggunakan shift()
mahasiswa.shift();

// 4. Menampilkan kembali isi array setelah dimodifikasi
console.log("\nNama Mahasiswa Setelah Dimodifikasi:");
for (let i = 0; i < mahasiswa.length; i++) {
    console.log(mahasiswa[i]);
}