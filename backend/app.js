const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify({
        message: "Backend is running successfully!",
        service: "Docker Week 4 Backend"
    }));
});

server.listen(3000, "0.0.0.0", () => {
    console.log("Backend running on port 3000");
});
