### Phase 1: The Clean Code Refactor


1.  **Create a Clean Structure:
    ```
    src/
    ├── controllers/
    │   └── todo.controller.js
    ├── services/
    │   └── todo.service.js
    ├── utils/
    │   └── constants.js
    └── server.js
    ```
2.  **Improve Naming:** Rename all variables, functions, and constants to be intention-revealing and follow standard JavaScript case conventions.
3.  **Modernize the Entire Module System (CJS to ESM):**
    *   **Step 1: Configure `package.json`:** Add the `"type": "module"` property to your `package.json`. This tells Node.js to treat all `.js` files in your project as ECMAScript Modules.
    *   **Step 2: Update Syntax:** Convert all `require()` calls to `import` statements and all `module.exports` to `export`.
        *   `const express = require('express')` becomes `import express from 'express'`.
        *   `module.exports = router` becomes `export default router`.
    *   **Step 3: Update File Imports:** When importing your own local files, you must now use the full file extension (e.g., `.js`).
        *   `import todoController from './todo.controller'` becomes `import todoController from './todo.controller.js'`.
4.  **Modernize Syntax:** Replace all `var` with `let` and `const`. Use arrow functions and template literals.
5.  **Eliminate Globals:** Move the `todos` array and `idCounter` out of the global scope and into the `todo.service.js` module to properly manage state.
6.  **Don't Repeat Yourself (DRY):** Create a reusable helper function inside your service for finding a todo by its ID.
7.  **Add Robust Error Handling:** Use `try...catch` blocks to handle potential crashes from `JSON.parse`.
8.  **Remove Magic Values:** Move values like the port number, status codes, and headers into a `constants.js` file.

**Goal of Phase 1:** A well-structured, readable, and stable application. The functionality should be identical to the original, but the code quality should be professional.

---

### Phase 2: The RESTful API Polish

Now that the code is clean, let's make the API truly RESTful.

1.  **Use Correct HTTP Status Codes:**
    *   `POST /todos`: Should return `201 Created`.
    *   `DELETE /todos/:id`: Should return `204 No Content`.
    *   Requests for non-existent IDs (e.g., `GET /todos/999`) should return `404 Not Found`.
    *   Invalid JSON in a request body should return `400 Bad Request`.
2.  **Consistent JSON Responses:** Ensure all error responses send back a consistent JSON object, like `{ "message": "Todo not found" }`.
3.  **Set the `Location` Header:** For a `201 Created` response, add a `Location` header pointing to the URL of the newly created resource (e.g., `Location: /todos/3`).

**Goal of Phase 2:** An API that communicates clearly and predictably with its clients, following web standards.

---

### Phase 3: Integrating Design Patterns

This is the final step. We will refactor and enhance our application using the design patterns we learned.


1.  **Implement the Singleton Pattern:**
    *   **Task:** Refactor your `TodoService` to be a Singleton. Ensure that every part of your application that uses the service is interacting with the exact same instance, guaranteeing a single source of truth for your in-memory data.

2.  **Implement the Strategy Pattern:**
    *   **Task:** Add a new feature to the `GET /todos` endpoint: sorting. The client should be able to specify a sorting strategy via a query parameter (e.g., `?sortBy=task` or `?sortBy=status`).
    *   Create a `SortingContext` that can be configured with different strategies.
    *   Create at least two strategy classes: `SortByTaskStrategy` (sorts alphabetically by task) and `SortByStatusStrategy` (sorts by completion status).
    *   Your controller should select the correct strategy based on the query parameter and use it to sort the data before sending the response.

3.    **Implement the Adapter Pattern:**
    *   **Task:** Imagine you need to send a notification whenever a high-priority todo is created. You have two third-party notification libraries with incompatible interfaces.
    *   **Step 1:** Add the following "libraries" to a new file, e.g., `utils/notifiers.js`.
        ```javascript
        // Incompatible Library 1
        class SlackNotifier {
            send(channel, author, message) {
                console.log(`[SLACK] Posting to #${channel}: "${message}" by ${author}.`);
            }
        }
        // Incompatible Library 2
        class EmailNotifier {
            dispatch(recipient, subject, body) {
                console.log(`[EMAIL] Sending to ${recipient} with subject "${subject}": ${body}`);
            }
        }
        ```
    *   **Step 2:** Create a unified `NotificationService` that uses the Adapter pattern. Create `SlackAdapter` and `EmailAdapter` classes/objects that conform to a standard interface like `notify(message)`.
    *   **Step 3:** In your `todo.controller.js`, when a new todo is created, use your `NotificationService` to send a notification.

**Goal of Phase 3:** A flexible, maintainable, and extensible application that uses proven solutions to common software design problems.
