//singelton DP
class TodoService {
  constructor() {
    if (TodoService.instance) {
      return TodoService.instance;
    }

    this.todosDatabase = [
      { id: 1, taskDescription: "Clean Code", isCompleted: false },
      { id: 2, taskDescription: "RESTful API", isCompleted: true },
      { id: 3, taskDescription: "Design Patterns", isCompleted: true },
    ];
    this.nextTodoId = 4;

    TodoService.instance = this; //savin the instance
  }

  findTodoById(id) {
    return this.todosDatabase.find((todo) => todo.id === id);
  }

  getAllTodosService() {
    return this.todosDatabase;
  }

  createTodoService(taskDescription) {
    const newTodo = {
      id: this.nextTodoId++,
      taskDescription,
      isCompleted: false,
    };
    this.todosDatabase.push(newTodo);
    return newTodo;
  }

  updateTodoService(id, updateData) {
    const todoToUpdate = this.findTodoById(id);
    if (!todoToUpdate) return null;

    todoToUpdate.taskDescription =updateData.taskDescription ?? todoToUpdate.taskDescription;
    todoToUpdate.isCompleted = updateData.isCompleted ?? todoToUpdate.isCompleted;

    return todoToUpdate;
  }

  deleteTodoService(id) {
    const df=this.findTodoById(id)
    const todoIndex = this.todosDatabase.findIndex((todo) => todo.id === id);
    if (todoIndex === -1) return false;
    this.todosDatabase.splice(todoIndex, 1);
    return true;
  }
}

const todoServiceInstance = new TodoService(); //instance creatin
export default todoServiceInstance;

