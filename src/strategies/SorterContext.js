class InventorySorter {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  executeSort(items, compareFn = compareByCategory) {
    if (!this.strategy) {
      throw new Error("Strategy pengurutan belum ditentukan.");
    }
    const t0 = performance.now();
    const { sortedData, comparisons } = this.strategy.sort(items, compareFn);
    const executionTimeMs = performance.now() - t0;

    return {
      algorithm: this.strategy.getName(),
      sortedData,
      comparisons,
      executionTimeMs
    };
  }
}