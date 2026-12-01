let produk = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headset"];

// 1. Cari produk Keyboard
if (produk.includes("Keyboard")) {
    console.log("Produk Keyboard ditemukan");
} else {
    console.log("Produk Keyboard tidak ditemukan");
}

// 2. Filter nama produk dengan panjang > 5
let hasil = produk.filter(x => x.length > 5);

console.log("Nama produk lebih dari 5 karakter:", hasil);
