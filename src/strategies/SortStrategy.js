// Interface Strategy Pattern untuk algoritma sorting
class SortStrategy {
  getName() {
    throw new Error("Method getName() harus diimplementasikan.");
  }

  /**
   * @param {Array<Object>} items - Array produk yang akan diurutkan
   * @param {Function} compareFn - Fungsi pembanding (a, b) => number
   * @returns {{ sortedData: Array<Object>, comparisons: number }}
   */
  sort(items, compareFn) {
    throw new Error("Method sort() harus diimplementasikan.");
  }
}

// Fungsi pembanding utama: urut alfabetis berdasarkan kategori, lalu nama produk & ID
function compareByCategory(a, b) {
  const catA = a.category.toLowerCase();
  const catB = b.category.toLowerCase();
  if (catA < catB) return -1;
  if (catA > catB) return 1;

  const nameA = a.productName.toLowerCase();
  const nameB = b.productName.toLowerCase();
  if (nameA < nameB) return -1;
  if (nameA > nameB) return 1;

  if (a.id < b.id) return -1;
  if (a.id > b.id) return 1;
  return 0;
}