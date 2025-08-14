const message = "Hello, Maria Eduarda Câmara Soares!";

Deno.serve({ port: 0 }, (req) => {
  return new Response(`<h2>${message}</h2>`, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
});
