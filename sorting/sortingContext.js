class SortingContext {
  constructor(strategy = null) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  sort(todos) {
    if (!this.strategy) return todos;
    return this.strategy.sort(todos);
  }
}

export default SortingContext;
