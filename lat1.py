nilai = [60, 85, 40, 90, 75, 50, 95]

# 1. Cari nilai 85
if 85 in nilai:
    posisi = nilai.index(85)
    print("Nilai 85 ditemukan pada index:", posisi)
else:
    print("Nilai 85 tidak ditemukan")

# 2. Filter nilai >= 75
nilai_lulus = [x for x in nilai if x >= 75]

print("Daftar nilai yang lulus:", nilai_lulus)
