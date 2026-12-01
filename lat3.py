suhu = [-3, 5, 0, -12, 8, 15, -1, 22]

# 1. Cari apakah nilai 0 ada
if 0 in suhu:
    print("Nilai 0 ditemukan dalam array")
else:
    print("Nilai 0 tidak ditemukan")

# 2. Filter suhu positif (> 0)
suhu_positif = [x for x in suhu if x > 0]

print("Suhu positif:", suhu_positif)
