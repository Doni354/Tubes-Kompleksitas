class ShellSortStrategy extends SortStrategy {
  getName() {
    return "Shell Sort (Iteratif)";
  }

  sort(items, compareFn = compareByCategory) {
    const arr = items.slice(); // salin array agar data asli tidak rusak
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
}