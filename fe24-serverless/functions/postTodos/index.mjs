import { sendResponse } from "../../utils/responses/index.mjs";

const todos = [];

export const handler = async (event) => {
  const body = JSON.parse(event.body);

  if (!body.todo) {
    return sendResponse(400, { error: "Missing todo in body" }); // Felkoden bad request, frontend skickar fel värde
  }

  const newTodo = { id: todos.length + 1, todo: body.todo };
  todos.push(newTodo);

  return sendResponse(200, {
    success: true,
    message: "Todo added!",
  });
};
