// strategy DP
export class SortByTaskStrategy {
  sort(todos) {
    return [...todos].sort((a, b) =>
      a.taskDescription.localeCompare(b.taskDescription)
    );
  }
}

export class SortByStatusStrategy {
  sort(todos) {
    return [...todos].sort((a, b) => a.isCompleted - b.isCompleted);
  }
}
