// Ukuran uji: 6 titik dari n = 100 s.d. 1000
const UKURAN_N = [100, 200, 400, 600, 800, 1000];
const ULANG = 5;

// Parser CSV ringan yang aman terhadap tanda kutip (tanpa library eksternal)
function parseGroceryCSV(csvText) {
  const lines = csvText.trim().split(/\r?\n/);
  const headers = splitCSVLine(lines[0]);
  const idx = {
    id: headers.indexOf("Product_ID"),
    name: headers.indexOf("Product_Name"),
    category: headers.indexOf("Catagory") !== -1 ? headers.indexOf("Catagory") : headers.indexOf("Category"),
    supplier: headers.indexOf("Supplier_Name"),
    stock: headers.indexOf("Stock_Quantity"),
    price: headers.indexOf("Unit_Price"),
    status: headers.indexOf("Status")
  };

  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const cols = splitCSVLine(lines[i]);
    const rawCat = (cols[idx.category] || "").trim();
    rows.push({
      id: (cols[idx.id] || "").trim(),
      productName: (cols[idx.name] || "").trim(),
      category: rawCat === "" ? "Uncategorized" : rawCat,
      supplier: (cols[idx.supplier] || "").trim(),
      stock: (cols[idx.stock] || "0").trim(),
      unitPrice: (cols[idx.price] || "").trim(),
      status: (cols[idx.status] || "").trim()
    });
  }
  return rows;
}

function splitCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

// Ambil n data dari dataset (duplikasi otomatis jika n > 990)
function sampleDataset(masterData, n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const item = masterData[i % masterData.length];
    out.push({
      ...item,
      id: i >= masterData.length ? `${item.id}-dup${i}` : item.id
    });
  }
  return out;
}

// Acak deterministik (Fisher-Yates) untuk Average Case
function shuffleDeterministic(items, seed = 42) {
  const arr = items.slice();
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

// Susunan seimbang (median selalu di ujung) untuk Best Case Quick Sort (pivot terakhir)
function buildBalancedOrderForQuickSort(sortedArr) {
  const res = [];
  function fill(l, r) {
    if (l > r) return;
    const mid = Math.floor((l + r) / 2);
    fill(l, mid - 1);
    fill(mid + 1, r);
    res.push(sortedArr[mid]); // median diletakkan terakhir agar jadi pivot ideal
  }
  fill(0, sortedArr.length - 1);
  return res;
}

// Menyiapkan data uji sesuai skenario (menggunakan ShellSort sendiri, bukan Array.sort)
function prepareScenarioData(masterData, n, scenario, algoType) {
  const base = sampleDataset(masterData, n);
  if (scenario === "average") {
    return shuffleDeterministic(base, 12345);
  }

  const helper = new ShellSortStrategy();
  const sortedAsc = helper.sort(base, compareByCategory).sortedData;

  if (scenario === "best") {
    // Best case Shell Sort = sudah terurut A-Z; Best case Quick Sort = partisi seimbang
    return algoType === "shell" ? sortedAsc : buildBalancedOrderForQuickSort(sortedAsc);
  }

  if (scenario === "worst") {
    // Worst case Quick Sort (pivot akhir) = sudah terurut A-Z
    // Worst case Shell Sort = terurut terbalik Z-A
    if (algoType === "quick") return sortedAsc;
    return sortedAsc.slice().reverse();
  }

  return base;
}

// Mengukur rata-rata running time (hanya proses algoritma)
function measureStrategy(sorter, strategy, data) {
  sorter.setStrategy(strategy);
  // 1x warm-up ringan
  sorter.executeSort(data);

  let totalMs = 0;
  let lastComparisons = 0;
  for (let k = 0; k < ULANG; k++) {
    const res = sorter.executeSort(data);
    totalMs += res.executionTimeMs;
    lastComparisons = res.comparisons;
  }
  return {
    avgMs: totalMs / ULANG,
    comparisons: lastComparisons
  };
}

