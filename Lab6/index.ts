import mongoose from "mongoose";
import TodoModel from "./model";

export default function Lab6(app) {
  app.get("/lab6/status", (req, res) => {
    const configured = !!process.env.DATABASE_CONNECTION_STRING;
    const connected = mongoose.connection.readyState === 1;
    res.json({
      mongo: connected,
      database: configured ? mongoose.connection.name : "not configured",
      ...(configured ? {} : { note: "DATABASE_CONNECTION_STRING is not set." }),
    });
  });
  app.get("/lab6/todos", async (req, res) => {
    const filter = req.query.completed === "true" ? { completed: true } : {};
    const todos = await TodoModel.find(filter);
    res.json(todos);
  });
  app.post("/lab6/todos", async (req, res) => {
    const todo = await TodoModel.create(req.body);
    res.json(todo);
  });
  app.put("/lab6/todos/:id", async (req, res) => {
    const todo = await TodoModel.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { returnDocument: "after" }
    );
    if (!todo) {
      res.status(404).json({ message: `Todo ${req.params.id} not found` });
      return;
    }
    res.json(todo);
  });
  app.get("/lab6/todos/:id", async (req, res) => {
    const todo = await TodoModel.findById(req.params.id);
    if (!todo) {
      res.status(404).json({ message: `Todo ${req.params.id} not found` });
      return;
    }
    res.json(todo);
  });
  app.delete("/lab6/todos/:id", async (req, res) => {
    const todo = await TodoModel.findByIdAndDelete(req.params.id);
    if (!todo) {
      res.status(404).json({ message: `Todo ${req.params.id} not found` });
      return;
    }
    res.json(todo);
  });
}