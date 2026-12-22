const http = require("http");
const lowestCommonMultiple = require("./lcm");

const port = process.env.PORT || 3000;

const server = http.createServer((request, response) => {
  if (request.method !== "GET") {
    response.writeHead(405, { "Content-Type": "text/plain" });
    response.end("Method Not Allowed");
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  const x = url.searchParams.get("x");
  const y = url.searchParams.get("y");

  response.writeHead(200, {
    "Content-Type": "text/plain",
    "Access-Control-Allow-Origin": "*",
  });
  response.end(lowestCommonMultiple(x, y));
});

server.listen(port, () => {
  console.log(`LCM service listening on port ${port}`);
});
