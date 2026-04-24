const http = require("http");
const fs = require("fs");

const PORT = 3000;

const readData = () => {
    return JSON.parse(fs.readFileSync("students.json" , "utf8"));
};

const writeData = (data) => {
    fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
};
const server = http.createServer((req, res) => {
res.writeHead(200);
res.end("Server is running ......");
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});