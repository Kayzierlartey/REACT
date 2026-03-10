//Import Express
const express = require("express");

//Creating the server 
const server = express();

server.get("/", (req, res) => {
  res.send("Welcome to Express server");
});

server.get("/about", (req, res) => {
  res.send("About this application");
});

server.get("/contact", (req, res) => {
  res.send("Contact page");
});

server.get("/products", (req, res) => {
  const products = [
    { id: 1, name: "Laptop", price: 100 },
    { id: 2, name: "Bag", price: 800 },
    { id: 3, name: "Shoes", price: 150 },
  ];
  res.json(products);
});

server.get("/api/user", (req, res) => {
  const user = {
    id: 1,
    name: "Kayzier",
    email: "kayzier@example.com",
  };
  res.json(user);
});

//starting the server
server.listen(4000, "127.0.0.1", () => {
  console.log(`Server is running on port 4000`);
});