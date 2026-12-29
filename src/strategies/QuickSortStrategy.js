class QuickSortStrategy extends SortStrategy {
  getName() {
    return "Quick Sort (Rekursif)";
  }

  sort(items, compareFn = compareByCategory) {
    const arr = items.slice();
    const stats = { comparisons: 0 };

    if (arr.length > 1) {
      this._quickSort(arr, 0, arr.length - 1, compareFn, stats);
    }

    return { sortedData: arr, comparisons: stats.comparisons };
  }

  _quickSort(arr, low, high, compareFn, stats) {
    if (low < high) {
      const pivotIdx = this._partition(arr, low, high, compareFn, stats);
      this._quickSort(arr, low, pivotIdx - 1, compareFn, stats);
      this._quickSort(arr, pivotIdx + 1, high, compareFn, stats);
    }
  }

  // Lomuto partition dengan pivot = elemen terakhir (arr[high])
  _partition(arr, low, high, compareFn, stats) {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      stats.comparisons++;
      if (compareFn(arr[j], pivot) <= 0) {
        i++;
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
      }
    }

    const tmp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = tmp;
    return i + 1;
  }
}

