const http = require("http");

const PORT = 3000;

// BUG: should generate new number per request, but this runs only once.
// const randomNumber = Math.floor(Math.random() * 100) + 1;

const server = http.createServer((req, res) => {
  const randomNumber = Math.floor(Math.random() * 100) + 1;
  if (req.url === "/random" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ number: randomNumber }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
