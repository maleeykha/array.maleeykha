let nilai = [60, 85, 40, 90, 75, 50, 95];

// 1. Cari nilai 85
let posisi = nilai.indexOf(85);

if (posisi !== -1) {
    console.log("Nilai 85 ditemukan pada index:", posisi);
} else {
    console.log("Nilai 85 tidak ditemukan");
}

// 2. Filter nilai >= 75
let nilaiLulus = nilai.filter(x => x >= 75);

console.log("Daftar nilai yang lulus:", nilaiLulus);
