//This allows us to create a web server
const http = require("http");


// Create the server
// req  → represents the request coming from the client (browser)
// res  → represents the response we send back to the client
const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  //this hanldes only the get requests Only handle GET requests
  if (method === "GET") {

    // Home Route
    if (url === "/") {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("Welcome to my server");
    }

    // About Route
    else if (url === "/about") {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("About us");
    }

    // Contact Route
    else if (url === "/contact") {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("Contact us");
    }

    // Time Route
    else if (url === "/time") {
      res.writeHead(200, { "Content-Type": "text/plain" });
      const currentTime = new Date().toString();
      res.end(currentTime);
    }

    // API Student Route
    else if (url === "/api/student") {
      res.writeHead(200, { "Content-Type": "application/json" });

      const student = {
        name: "Kayzier", 
        course: "Node.js",
        week: 1,
      };

      res.end(JSON.stringify(student));
    }

    // 404 Route
    else {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("404 - Route Not Found");
    }
  } 
  
  //this is handling only the GET requests
  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 - Route Not Found");
  }
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});