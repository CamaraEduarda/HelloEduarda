import http from "http";

const message = "Hello, Maria Eduarda Câmara Soares!";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<h2>${message}</h2>`);
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
