const http = require("http");
const PORT = 3000;

const server = http.createServer((req, res) => {
res.writeHead(200);
res.end("Server is running ......");
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});