produk = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headset"]

# 1. Cari produk Keyboard
if "Keyboard" in produk:
    print("Produk Keyboard ditemukan")
else:
    print("Produk Keyboard tidak ditemukan")

# 2. Filter nama produk dengan panjang > 5
hasil = [x for x in produk if len(x) > 5]

print("Nama produk lebih dari 5 karakter:", hasil)
