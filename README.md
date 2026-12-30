# Fitur Urutkan Produk berdasarkan Kategori dengan Shell Sort (Iteratif) vs Quick Sort (Rekursif)

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2026/2027  
> Kelompok: **Kelompok Kompleksitas Ketintang** · Nomor Studi Kasus (Bank Soal Tubes): **32**

## 1. Judul
**Fitur Urutkan Produk berdasarkan Kategori pada Aplikasi Manajemen Inventori Minimarket Menggunakan Shell Sort (Iteratif) vs Quick Sort (Rekursif)**

## 2. Anggota Kelompok
| NIM | Nama Lengkap | Kontribusi |
|---|---|---|
| `[108082500025]` | Daffa Rendra Anggara Putra Basuki | Implementasi Quick Sort (rekursif), generator 3 skenario uji & benchmark, analisis kompleksitas |
| `[108082500018]` | Aidil Fitrah Romadhoni | Persiapan dataset Kaggle, kerangka Strategy Pattern, implementasi Shell Sort (iteratif), & penyusunan `README.md` |
| `[108082500019]` | Muhammad Nusyaa Alfindy | Tampilan aplikasi web (`src/index.html`), grafik perbandingan, screenshot tampilan. |

## 3. Deskripsi Studi Kasus
**User Story:**  
*"Sebagai staf gudang minimarket, saya ingin mengurutkan daftar produk berdasarkan kategori, sehingga saya bisa menampilkan produk terkelompok rapi per kategori."*

**Dataset:**  
* **Sumber:** *Grocery Inventory and Sales Dataset* ([Kaggle](https://www.kaggle.com/datasets/salahuddinahmedshuvo/grocery-inventory-and-sales-dataset))
* **Jumlah Data:** 990 baris produk asli (16 kolom). Untuk pengujian ukuran $n = 1000$, dilakukan duplikasi 10 data dari dataset asli.
* **Kolom yang Digunakan:** `Catagory` (kunci pengurutan alfabetis A–Z; 1 baris kosong diisi `"Uncategorized"`), `Product_Name` & `Product_ID` (sebagai *tie-breaker*), `Supplier_Name`, `Stock_Quantity`, dan `Unit_Price`.

**Fitur Aplikasi:**
1. Mengurutkan daftar produk berdasarkan kategori secara alfabetis (A–Z) dengan 2 mode algoritma yang bisa dipilih pengguna (**Shell Sort** atau **Quick Sort**).
2. Menampilkan waktu eksekusi (`ms`) dan jumlah perbandingan (*comparisons*) setiap kali pengurutan dijalankan.
3. Benchmark otomatis untuk 6 ukuran data ($n = 100, 200, 400, 600, 800, 1000$) pada 3 skenario (*Best Case*, *Average Case*, *Worst Case*) beserta grafik perbandingan.

## 4. Deskripsi Dua Algoritma & Arsitektur

### 4.1 Arsitektur Strategy Pattern
Kedua algoritma dibungkus dalam satu kontrak/interface yang sama (`SortStrategy`) dengan method `sort(items, compareFn)` dan dipanggil melalui kelas `InventorySorter`. Dengan pola ini, algoritma dapat saling ditukar saat *runtime* tanpa mengubah kode pemanggil.

### 4.2 Versi Iteratif — Shell Sort
Shell Sort adalah pengembangan dari Insertion Sort yang membandingkan dan menukar elemen berjarak *gap* tertentu ($n/2, n/4, \dots, 1$) secara iteratif hingga *gap* bernilai 1.

```javascript
sort(items, compareFn = compareByCategory) {
  const arr = items.slice();
  const n = arr.length;
  let comparisons = 0;

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;
      while (j >= gap) {
        comparisons++;
        if (compareFn(arr[j - gap], temp) > 0) {
          arr[j] = arr[j - gap];
          j -= gap;
        } else {
          break;
        }
      }
      arr[j] = temp;
    }
  }
  return { sortedData: arr, comparisons };
}
```

### 4.3 Versi Rekursif — Quick Sort
Quick Sort menggunakan pendekatan *Divide and Conquer* dengan memilih satu elemen sebagai *pivot* (partisi Lomuto, pivot elemen terakhir `arr[high]`), lalu membagi array menjadi dua sub-array secara rekursif.
* **Base case:** `low >= high` (sub-array kosong atau hanya berisi 1 elemen).
* **Recursive case:** Memanggil `_quickSort` untuk bagian kiri (`low` s.d. `pivotIdx - 1`) dan kanan (`pivotIdx + 1` s.d. `high`).

```javascript
_quickSort(arr, low, high, compareFn, stats) {
  if (low < high) { // base case: berhenti jika low >= high
    const pivotIdx = this._partition(arr, low, high, compareFn, stats);
    this._quickSort(arr, low, pivotIdx - 1, compareFn, stats);
    this._quickSort(arr, pivotIdx + 1, high, compareFn, stats);
  }
}
```

## 5. Cara Menjalankan Aplikasi
```bash
git clone https://github.com/Doni354/Tubes-Kompleksitas.git
cd Tubes-Kompleksitas
```
1. Pastikan file dataset berada di `data/Grocery_Inventory_and_Sales_Dataset.csv`.
2. Buka `src/index.html` menggunakan ekstensi **Live Server** di VS Code (agar dataset dimuat otomatis), atau buka langsung di browser lalu pilih file CSV melalui tombol *Choose File*.

## 6. Screenshot Aplikasi

### 6.1 Pengurutan Produk dengan Shell Sort (Iteratif)
![Tampilan Aplikasi — Shell Sort (Iteratif)](screenshots/Shell-Sort-iteratif.png)

### 6.2 Pengurutan Produk dengan Quick Sort (Rekursif)
![Tampilan Aplikasi — Quick Sort (Rekursif)](screenshots/QuicShort%28Reksrusif%29.png)

## 7. Grafik & Tabel Perbandingan Running Time
**Metode Pengukuran:**  
Waktu eksekusi diukur menggunakan `performance.now()` hanya pada proses algoritma (tidak termasuk render tabel/grafik). Setiap ukuran $n \in \{100, 200, 400, 600, 800, 1000\}$ didahului 1x *warm-up* lalu dijalankan **5 kali** dan diambil rata-ratanya.

### 7.1 Average Case (Data Acak)
![Grafik Average Case](screenshots/Shell-Sort-Average.png)

| n | Shell Sort (ms) | Shell Comparisons | Quick Sort (ms) | Quick Comparisons |
|---|---|---|---|---|
| 100 | 0.1800 | 893 | 0.1000 | 568 |
| 200 | 0.4600 | 2390 | 0.1800 | 1505 |
| 400 | 0.9800 | 5292 | 0.5000 | 3422 |
| 600 | 1.4200 | 8493 | 0.7200 | 6105 |
| 800 | 1.9200 | 13087 | 0.8200 | 7516 |
| 1000 | 1.9400 | 14969 | 0.9400 | 10393 |

### 7.2 Best Case (Terurut A–Z untuk Shell Sort / Partisi Seimbang untuk Quick Sort)
![Grafik Best Case](screenshots/QuickShort-BsetCasr.png)

| n | Shell Sort (ms) | Shell Comparisons | Quick Sort (ms) | Quick Comparisons |
|---|---|---|---|---|
| 100 | 0.1200 | 503 | 0.1600 | 875 |
| 200 | 0.1600 | 1203 | 0.4800 | 3119 |
| 400 | 0.3800 | 2803 | 1.0800 | 10672 |
| 600 | 0.5600 | 4804 | 1.9200 | 24006 |
| 800 | 0.6600 | 6403 | 2.3600 | 37009 |
| 1000 | 0.6600 | 8006 | 3.0800 | 53267 |

### 7.3 Worst Case (Quick Sort: Data Sudah Terurut A–Z; Shell Sort: Terbalik Z–A)
![Grafik Worst Case](screenshots/BesCast-WoerstCase.png)

| n | Shell Sort (ms) | Shell Comparisons | Quick Sort (ms) | Quick Comparisons |
|---|---|---|---|---|
| 100 | 0.1200 | 668 | 0.5600 | 4950 |
| 200 | 0.2200 | 1628 | 1.4200 | 19900 |
| 400 | 0.4600 | 3848 | 4.2400 | 79800 |
| 600 | 0.5800 | 6512 | 7.5200 | 179700 |
| 800 | 0.7200 | 8888 | 13.9800 | 319600 |
| 1000 | 0.9800 | 11716 | 22.4800 | 499500 |

## 8. Tabel Kelas Kompleksitas
| Versi | Relasi / Hitungan | Best Case | Average Case | Worst Case | Space Complexity |
|---|---|---|---|---|---|
| **Shell Sort (Iteratif)** | $T(n) = \sum_{k=1}^{\log_2 n} \text{kerja pada gap } \lfloor n/2^k \rfloor$ | $O(n \log n)$ | $\approx O(n^{1.25})$ s.d. $O(n^{1.5})$ | $O(n^2)$ | $O(1)$ |
| **Quick Sort (Rekursif)** | Best/Avg: $T(n) = 2T(n/2) + cn$ <br> Worst: $T(n) = T(n-1) + cn$ | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ s.d. $O(n)$ |

**Ringkasan Penurunan:**
* **Shell Sort:** Dengan *gap sequence* asli Shell ($n/2, n/4, \dots, 1$), perulangan *gap* berjalan $\log_2 n$ kali. Pada *best case* (data sudah terurut), *inner while loop* langsung berhenti setelah 1 perbandingan sehingga $T(n) = O(n \log n)$.
* **Quick Sort:** Pada *average/best case*, partisi membagi array relatif seimbang sehingga $T(n) = 2T(n/2) + cn \implies O(n \log n)$ (berdasarkan *Master Theorem*). Pada *worst case* (data sudah terurut saat pivot = elemen terakhir), partisi selalu tidak seimbang ($n-1$ dan $0$), sehingga:
  $$T(n) = T(n-1) + cn = c \sum_{i=1}^{n} i = \frac{cn(n+1)}{2} \in O(n^2)$$

## 9. Analisis Perbandingan & Mini ADR

### 9.1 Analisis Teori vs Hasil Percobaan
* **Average Case (Data Acak):** Quick Sort konsisten lebih cepat dibanding Shell Sort di seluruh titik uji. Pada $n = 1000$, Quick Sort hanya membutuhkan **0.9400 ms** (`10.393` perbandingan) dibandingkan Shell Sort yang membutuhkan **1.9400 ms** (`14.969` perbandingan). Hal ini sesuai dengan teori bahwa *average case* Quick Sort adalah $O(n \log n)$ dengan konstanta rendah, sedangkan Shell Sort (gap $n/2$) berada di kisaran $O(n^{1.25})$–$O(n^{1.5})$.
* **Best Case:** Shell Sort sangat unggul (**0.6600 ms**, `8.006` perbandingan pada $n = 1000$) karena pada data yang sudah terurut A–Z, *inner while loop* langsung berhenti setelah 1 perbandingan pada setiap elemen sehingga total kerja berjalan dalam $O(n \log n)$. Pada Quick Sort (**3.0800 ms**, `53.267` perbandingan), meskipun data awal disusun dengan median di akhir, proses partisi Lomuto mengubah urutan elemen di sub-array kiri/kanan sehingga pivot pada pemanggilan rekursif berikutnya tidak selalu tepat di median—namun performanya tetap jauh lebih baik dibanding *worst case*.
* **Worst Case:** Saat data inventori sudah terurut berdasarkan kategori (A–Z), Quick Sort dengan pivot elemen terakhir mengalami degradasi performa drastis menuju $O(n^2)$ dengan jumlah perbandingan persis sebesar $\frac{n(n-1)}{2}$ (**499.500** perbandingan dan **22.4800 ms** pada $n = 1000$). Sebaliknya, Shell Sort pada data terurut terbalik (Z–A) tetap konsisten dan ~23× lebih cepat (**0.9800 ms**, `11.716` perbandingan).

### 9.2 Mini ADR (*Architecture Decision Record*)
* **Judul Keputusan:** Pemilihan Algoritma Pengurutan Default untuk Sistem Inventori Minimarket yang Datanya Terus Diperbarui.
* **Konteks:** Data inventori minimarket terus menerima penambahan produk baru atau pembaruan stok secara berkala, sehingga daftar produk di database sering berada dalam kondisi **hampir terurut (*nearly sorted*)**.
* **Keputusan:** Memilih **Shell Sort (Iteratif)** sebagai algoritma *default* yang lebih stabil pada sistem inventori ini (dengan tetap menyediakan opsi Quick Sort melalui *Strategy Pattern*).
* **Alasan & Trade-off:**
  1. **Konsistensi Performa:** Quick Sort memang lebih cepat secara rata-rata pada data acak ($O(n \log n)$), tetapi sangat rentan jatuh ke *worst case* $O(n^2)$ pada data yang sudah/hampir terurut (kecuali dimodifikasi dengan *randomized pivot* atau *median-of-three*).
  2. **Keamanan Memori (*Call Stack*):** Shell Sort berjalan secara iteratif dan *in-place* dengan ruang memori konstan $O(1)$, sehingga bebas dari risiko *stack overflow* saat ukuran data membesar pada skenario terburuk.
* **Konsekuensi:** Untuk skala data inventori ribuan produk yang sering hampir terurut, sistem mendapatkan waktu respons yang konsisten dan aman. Jika di masa depan data tumbuh ke ratusan ribu baris acak, tim dapat menukar strategi ke *Randomized Quick Sort* atau *Merge Sort* cukup dengan menambah kelas turunan `SortStrategy` tanpa mengubah kode pemanggil.

## 10. Referensi
1. Levitin, A. (2012). *Introduction to the Design and Analysis of Algorithms*, 3rd ed. Pearson.
2. Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2009). *Introduction to Algorithms*, 3rd ed. MIT Press.
3. Shuvo, S. A. *Grocery Inventory and Sales Dataset*. Kaggle. https://www.kaggle.com/datasets/salahuddinahmedshuvo/grocery-inventory-and-sales-dataset
4. MDN Web Docs. *Performance: now() method*. https://developer.mozilla.org/en-US/docs/Web/API/Performance/now