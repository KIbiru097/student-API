const http = require("http");
const fs = require("fs");

const PORT = 3000;

const readData = () => {
    return JSON.parse(fs.readFileSync("students.json" , "utf8"));
};

const writeData = (data) => {
    fs.writeFileSync("students.json" , JSON.stringify(data , null ,2))

};

   const server = http.createServer((req, res) => {
  
    const url = req.url;
   const method = req.method;

  if (url === "/students" && method === "GET") {
    const data = readData();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  } 
 
  // GET student by ID
  else if (url.startsWith("/students/") && method === "GET") {
    const id = parseInt(url.split("/")[2]);
    const data = readData();
    const student = data.find(s => s.id === id);  
   if (student) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(student));
    } else {
      res.writeHead(404);
      res.end("Student not found");
    }
  }
  else {
    res.writeHead(404);
    res.end("Route not found");
  }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});