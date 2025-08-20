import { HttpStatusCodes } from "../utils/constants.js";
import todoService from "../services/todo.service.js";
import SortingContext from "../sorting/sortingContext.js";
import { SortByTaskStrategy, SortByStatusStrategy } from "../sorting/strategies.js";
import { SlackAdapter, EmailAdapter, NotificationService } from "../services/notification.service.js";

const notificationService = new NotificationService([
  new SlackAdapter(),
  new EmailAdapter(),
]);

const getAllTodosController = (req, res) => {
  try {
    const { sortBy } = req.query;
    let todos = todoService.getAllTodosService();

    const sortingContext = new SortingContext();
    if (sortBy === "task") {
      sortingContext.setStrategy(new SortByTaskStrategy());
    } else if (sortBy === "status") {
      sortingContext.setStrategy(new SortByStatusStrategy());
    }

    todos = sortingContext.sort(todos);

    res.status(HttpStatusCodes.OK).json(todos);
  } catch (error) {
    res.status(HttpStatusCodes.BAD_REQUEST).json({ message: error.message });
  }
};

const createTodoController = (req, res) => {
  try {
    const { taskDescription, isHighPriority } = req.body;
    if (!taskDescription) {
      return res
        .status(HttpStatusCodes.BAD_REQUEST)
        .json({ message: "Task description is required" });
    }

    const newTodo = todoService.createTodoService(taskDescription);

    if (isHighPriority) {
      notificationService.notifyAll(
        `High-priority todo created: "${newTodo.taskDescription}"`
      );
    }

    res
      .status(HttpStatusCodes.CREATED)
      .location(`/todos/${newTodo.id}`)
      .json(newTodo);
  } catch (error) {
    res.status(HttpStatusCodes.BAD_REQUEST).json({ message: error.message });
  }
};

const updateTodoController = (req, res) => {
  try {
    const todoId = parseInt(req.params.id, 10);
    const updatedTodo = todoService.updateTodoService(todoId, req.body);

    if (!updatedTodo) {
      return res
        .status(HttpStatusCodes.NOT_FOUND)
        .json({ message: "Todo not found" });
    }

    res.status(HttpStatusCodes.OK).json(updatedTodo);
  } catch (error) {
    res.status(HttpStatusCodes.BAD_REQUEST).json({ message: error.message });
  }
};

const deleteTodoController = (req, res) => {
  try {
    const todoId = parseInt(req.params.id, 10);
    const deletionSuccess = todoService.deleteTodoService(todoId);

    if (!deletionSuccess) {
      return res
        .status(HttpStatusCodes.NOT_FOUND)
        .json({ message: "Todo not found" });
    }

    res.sendStatus(HttpStatusCodes.NO_CONTENT);
  } catch (error) {
    res.status(HttpStatusCodes.BAD_REQUEST).json({ message: error.message });
  }
};

export default {
  getAllTodos: getAllTodosController,
  createTodo: createTodoController,
  updateTodo: updateTodoController,
  deleteTodo: deleteTodoController,
};
