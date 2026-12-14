const http = require("http");

const port = process.env.PORT || 3000;

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Hello from qa-codeonly-1128</h1>\n");
  })
  .on("error", (err) => {
    if (err.code !== "EADDRINUSE") {
      throw err;
    }
    console.error(`Port ${port} is already in use.`);
    process.exit(1);
  })
  .listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
  });
