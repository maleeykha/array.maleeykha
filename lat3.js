let suhu = [-3, 5, 0, -12, 8, 15, -1, 22];

// 1. Cari apakah nilai 0 ada
if (suhu.includes(0)) {
    console.log("Nilai 0 ditemukan dalam array");
} else {
    console.log("Nilai 0 tidak ditemukan");
}

// 2. Filter suhu positif (> 0)
let suhuPositif = suhu.filter(x => x > 0);

console.log("Suhu positif:", suhuPositif);
