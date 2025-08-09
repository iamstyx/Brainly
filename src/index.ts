import express from "express";

const app = express();

app.post("/api/v1/signup", (req, res) => {
  res.send("Hello World!");
});

app.post("/api/v1/signin", (req, res) => {
  res.send("Hello World!");
});

app.post("/api/v1/content", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/v1/content", (req, res) => {
  res.send("Hello World!");
});

app.delete("/api/v1/content", (req, res) => {
  res.send("Hello World!");
});

app.post("/api/v1/share", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/v1/:shareLink", (req, res) => {
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
