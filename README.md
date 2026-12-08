# Prediksi Pertumbuhan Pengguna Aplikasi dengan Algoritma Fibonacci Iteratif vs Rekursif

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2026/2027  
> Kelompok: **Kelompok Kompleksitas Ketintang** · Topik: **3. Fibonacci**

---

## 1. Judul
**Prediksi Pertumbuhan Pengguna Aplikasi Menggunakan Algoritma Fibonacci Iteratif vs Rekursif**

---

## 2. Anggota Kelompok
| NIM | Nama Lengkap | Kontribusi |
|---|---|---|
| `108082500025` | Daffa Rendra Anggara Putra Basuki | Implementasi versi iteratif, revisi analisis $T(n)$ di kertas, koordinasi kelompok |
| `108082500018` | Aidil Fitrah Romadhoni | Implementasi versi rekursif, sistem benchmark, analisis teori vs percobaan |
| `108082500019` | Muhammad Nusyaa Alfindy | Tampilan antarmuka web (`index.html`), dokumentasi `README.md`, screenshot & slide presentasi |

---

## 3. Deskripsi Studi Kasus
Aplikasi ini memodelkan **prediksi pertumbuhan jumlah pengguna aplikasi** pada periode waktu ke-$n$ (dalam satuan bulan) menggunakan pola deret Fibonacci, di mana jumlah pengguna pada periode ke-$n$ merupakan akumulasi pertumbuhan dari dua periode sebelumnya ($F(n) = F(n-1) + F(n-2)$).

Karena algoritma Fibonacci merupakan perhitungan matematis murni, tidak diperlukan dataset eksternal. Input program berupa bilangan bulat $n$ (periode bulan), dan sistem menyediakan dua fitur utama:
1. **Simulasi Prediksi (Single Input):** Menghitung prediksi jumlah pengguna pada bulan ke-$n$ menggunakan versi iteratif dan rekursif secara bersamaan untuk memastikan hasil identik.
2. **Benchmark & Grafik:** Mengukur *running time* kedua versi pada beberapa ukuran masukan $n = [5, 10, 15, 20, 25, 30, 35, 38]$ secara otomatis dan menampilkannya dalam bentuk tabel serta grafik garis.

---

## 4. Deskripsi Dua Algoritma

### 4.1 Versi Iteratif
Versi iteratif menghitung nilai Fibonacci secara berurutan dari bawah ke atas (*bottom-up*) menggunakan perulangan `for` mulai dari $i = 2$ hingga $n$, dengan menyimpan dua nilai sebelumnya (`prev2` dan `prev1`).

```javascript
function versiIteratif(n) {
  if (n <= 1) return n;
  let prev2 = 0;
  let prev1 = 1;
  let curr = 0;
  for (let i = 2; i <= n; i++) {
    curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return curr;
}
```

### 4.2 Versi Rekursif
Versi rekursif memecah masalah secara langsung mengikuti definisi matematis Fibonacci dengan memanggil dirinya sendiri dua kali hingga mencapai kondisi berhenti.
* **Base case:** `if (n <= 1) return n;`
* **Recursive case:** `return versiRekursif(n - 1) + versiRekursif(n - 2);`

```javascript
function versiRekursif(n) {
  if (n <= 1) return n; // base case
  return versiRekursif(n - 1) + versiRekursif(n - 2); // recursive case
}
```

### 4.3 Alasan Pemilihan
Algoritma Fibonacci dipilih karena menunjukkan kontras kompleksitas yang sangat ekstrem antara pendekatan iteratif ($O(n)$) dan rekursif naif ($O(2^n)$), sehingga perbedaan performa pada grafik *running time* terlihat sangat jelas meskipun untuk nilai $n$ yang relatif kecil.

---

## 5. Cara Menjalankan Aplikasi
```bash
git clone https://github.com/Doni354/Tubes-Kompleksitas.git
cd Tubes-Kompleksitas/src
```
Buka file `index.html` langsung di browser (Chrome/Edge/Firefox) atau jalankan menggunakan ekstensi **Live Server** di VS Code.

---

## 6. Screenshot Aplikasi
*(Ganti/unggah gambar hasil screenshot aplikasi kalian ke folder `screenshots/`)*

![Tampilan utama](screenshots/tampilan-utama.png)
![Hasil pengukuran](screenshots/hasil-pengukuran.png)

---

## 7. Grafik Perbandingan Running Time
*(Jalankan pengukuran di `src/index.html`, screenshot grafiknya ke `screenshots/grafik-running-time.png`, lalu klik tombol "Salin tabel (Markdown)" dan tempel hasilnya di bawah ini)*

![Grafik running time](screenshots/grafik-running-time.png)


| n (ukuran masukan) | Iteratif (ms) | Rekursif (ms) |
|---|---|---|
| 1000 | 0.0400 | 0.0800 |
| 5000 | 0.0200 | 0.1000 |
| 10000 | 0.0200 | 0.1400 |
| 50000 | 0.0200 | 0.8000 |
| 100000 | 0.0800 | 1.9600 |
| 500000 | 0.4600 | 10.3400 |
| 1000000 | 1.1800 | 21.8000 |

**Metode Pengukuran:**  
Waktu eksekusi diukur menggunakan `performance.now()` di JavaScript. Setiap ukuran masukan $n$ dijalankan sebanyak **5 kali** pengulangan lalu diambil nilai rata-ratanya. Pengukuran hanya mencakup eksekusi fungsi algoritma (`versiIteratif` dan `versiRekursif`), tidak termasuk proses render tampilan HTML maupun grafik.

---

## 8. Tabel Kelas Kompleksitas
*(Foto perhitungan tulis tangan tersedia di folder `analisis/`)*

| Versi | Relasi / Hitungan | Best Case | Worst Case | Average Case | Kelas |
|---|---|---|---|---|---|
| **Iteratif** | $T(n) = 3 + 3(n - 1) = 3n$ | $O(1)$ saat $n \le 1$ | $O(n)$ saat $n \ge 2$ | $O(n)$ | $O(n)$ |
| **Rekursif** | $T(n) = T(n-1) + T(n-2) + c$ | $O(1)$ saat $n \le 1$ | $O(2^n)$ saat $n > 1$ | $O(2^n)$ | $O(2^n)$ |

**Ringkasan Penurunan:**
* **Iteratif:** Inisialisasi 3 variabel butuh waktu konstan. Perulangan berjalan $(n - 1)$ kali dengan 3 operasi dasar per iterasi, sehingga $T(n) = 3 + 3(n-1) = 3n \in O(n)$.
* **Rekursif:** Karena $T(n-1) > T(n-2)$, batas atas (*upper bound*) relasi rekurensi adalah $T(n) \le 2T(n-1) + c$. Dengan substitusi berulang hingga kedalaman pohon rekursi $n$, diperoleh kompleksitas eksponensial $O(2^n)$.

---

## 9. Analisis Perbandingan
* **Kesesuaian Teori vs Percobaan:** Hasil grafik sesuai dengan teori kompleksitas. Kurva versi iteratif terlihat datar mendekati `0 ms` karena pertumbuhan waktunya linear ($O(n)$), sedangkan kurva versi rekursif melonjak tajam secara eksponensial mulai dari $n = 30$ hingga $n = 38$ ($O(2^n)$).
* **Versi yang Lebih Baik:** **Versi iteratif jauh lebih cepat dan efisien**. Pada versi rekursif naif, terjadi banyak perhitungan berulang (*overlapping subproblems*, misalnya `fib(3)` dihitung berkali-kali) serta *overhead* pemanggilan fungsi pada *call stack*.
* **Kapan Dipakai:** Versi **iteratif** wajib digunakan pada aplikasi nyata yang membutuhkan performa tinggi dan hemat memori. Versi **rekursif** murni hanya cocok untuk keperluan edukasi/demonstrasi definisi matematis atau jika dikombinasikan dengan teknik optimasi seperti *memoization* (Dynamic Programming).

---

## 10. Referensi
1. Levitin, A. (2012). *Introduction to the Design and Analysis of Algorithms*, 3rd ed. Pearson.
2. Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2009). *Introduction to Algorithms*, 3rd ed. MIT Press.
3. MDN Web Docs. *Performance: now() method*. https://developer.mozilla.org/en-US/docs/Web/API/Performance/now