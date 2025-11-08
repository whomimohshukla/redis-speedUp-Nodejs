const express = require("express");
const client = require("./client");
const axios = require("axios");

const app = express();

app.get("/getTodos", async (req, res) => {
  try {
    // 1️⃣ Check if todos are already cached
    const cachedTodos = await client.get("todos");
    if (cachedTodos) {
      console.log("Serving from Redis Cache 🚀");
      return res.json(JSON.parse(cachedTodos));
    }

    // 2️⃣ If not cached, fetch from API
    const response = await axios.get("https://jsonplaceholder.typicode.com/todos");
    const todos = response.data;

    // 3️⃣ Store in Redis with 30 seconds expiry
    await client.set("todos", JSON.stringify(todos));
    await client.expire("todos", 30);

    console.log("Fetched from API and cached in Redis ⚡");
    res.json(todos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
