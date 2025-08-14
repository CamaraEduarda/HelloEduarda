const message = "Hello, Maria Eduarda Câmara Soares!";

const server = Bun.serve({
  port: 0,
  fetch(req) {
    return new Response(`<h2>${message}</h2>`, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  },
});

console.log(`Server running at http://localhost:${server.port}`);
