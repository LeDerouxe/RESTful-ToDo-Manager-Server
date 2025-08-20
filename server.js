import express from "express"; 
import { PORT } from "./utils/constants.js"; 
import todoController from "./controllers/todo.controller.js"; 

const appServer = express(); 
appServer.use(express.json());

appServer.get("/todos", todoController.getAllTodos);
appServer.post("/todos", todoController.createTodo);
appServer.put("/todos/:id", todoController.updateTodo);
appServer.delete("/todos/:id", todoController.deleteTodo);


appServer.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default appServer;
