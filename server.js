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
else if (url === "/students" && method === "POST") {
  let body = "";

  req.on("data", chunk => {
    body += chunk.toString();
  });

  req.on("end", () => {
    const newStudent = JSON.parse(body);
    const data = readData();

    newStudent.id = data.length ? data[data.length - 1].id + 1 : 1;
    data.push(newStudent);

    writeData(data);

    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(JSON.stringify(newStudent));
  });
}

  // PUT
  else if (url.startsWith("/students/") && method === "PUT") {
    const id = parseInt(url.split("/")[2]);
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const updatedData = JSON.parse(body);
      const data = readData();

      const index = data.findIndex(s => s.id === id);

      if (index !== -1) {
        data[index] = { ...data[index], ...updatedData };
        writeData(data);

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data[index]));
      } else {
        res.writeHead(404);
        res.end("Student not found");
      }
    });
  }
  else if (url.startsWith("/students/") && method === "DELETE") {
    const id = parseInt(url.split("/")[2]);
    const data = readData();

    const newData = data.filter(s => s.id !== id);

    if (data.length === newData.length) {
      res.writeHead(404);
      res.end("Student not found");
    } else {
      writeData(newData);
      res.writeHead(200);
      res.end("Student deleted");
    }
  }

  // Default
  else {
    res.writeHead(404);
    res.end("Route not found");
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});