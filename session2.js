// const http = require('http');
// const url = require('url');

// let menu = [
//   { id: 1, name: "Pizza", price: 299, available: true },
//   { id: 2, name: "Burger", price: 149, available: true },
//   { id: 3, name: "Pasta", price: 199, available: true }
// ];

// const server = http.createServer((req, res) => {
//     console.log("this is url"+req.url)

//   const parsedUrl = url.parse(req.url, true);
//     console.log("Parsed URL:"+parsedUrl);
//   const path = parsedUrl.pathname;
//   const method = req.method;

//   res.setHeader("Content-Type", "application/json");

//   // GET all menu items
//   if (method === "GET" && path === "/menu") {
//     res.writeHead(200);
//     res.end(JSON.stringify(menu));
//   }

//   // GET specific menu item
//   else if (method === "GET" && path.startsWith("/menu/")) {
//     const id = parseInt(path.split("/")[2]);
//     const item = menu.find(item => item.id === id);
//     if (item) {
//       res.writeHead(200);
//       res.end(JSON.stringify(item));
//     } else {
//       res.writeHead(404);
//       res.end(JSON.stringify({ error: "Item not found" }));
//     }
//   }

//   // POST - Add a new menu item
//   else if (method === "POST" && path === "/menu") {
//     let body = "";
//     req.on("data", chunk => { body += chunk.toString(); });
//     req.on("end", () => {
//       const newItem = JSON.parse(body);
//       newItem.id = menu.length ? menu[menu.length - 1].id + 1 : 1;
//       menu.push(newItem);
//       res.writeHead(201);
//       res.end(JSON.stringify({ message: "Item added", item: newItem }));
//     });
//   }

//   // PUT - Update an existing menu item
//   else if (method === "PUT" && path.startsWith("/menu/")) {
//     const id = parseInt(path.split("/")[2]);
//     let body = "";
//     req.on("data", chunk => { body += chunk.toString(); });
//     req.on("end", () => {
//       const updatedData = JSON.parse(body);
//       const index = menu.findIndex(m => m.id === id);
//       if (index !== -1) {
//         menu[index] = { ...menu[index], ...updatedData };
//         res.writeHead(200);
//         res.end(JSON.stringify({ message: "Item updated", item: menu[index] }));
//       } else {
//         res.writeHead(404);
//         res.end(JSON.stringify({ error: "Item not found" }));
//       }
//     });
//   }

//   // DELETE - Remove a menu item
//   else if (method === "DELETE" && path.startsWith("/menu/")) {
//     const id = parseInt(path.split("/")[2]);
//     const index = menu.findIndex(m => m.id === id);
//     if (index !== -1) {
//       const deletedData = menu.splice(index, 1);
//       res.writeHead(200);
//       res.end(JSON.stringify({ message: "Item deleted", item: deletedData[0] }));
//     } else {
//       res.writeHead(404);
//       res.end(JSON.stringify({ error: "Item not found" }));
//     }
//   }

//   // Default case
//   else {
//     res.writeHead(404);
//     res.end(JSON.stringify({ error: "Page not found" }));
//   }
// });

// server.listen(3000, () => {
//   console.log("Server running at http://localhost:3000");
// });


const fs = require("fs");

//write file 
fs.writeFile("example.txt", "Hello, World!", (err) => {
    if (err) throw err;
    console.log("File has been created");
});

// //read file
fs.readFile("example.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("File content:", data);
});

// //update file
fs.appendFile("example.txt", "\nAppended content.", (err) => {
    if (err) throw err;
    console.log("File has been updated");
});

// //delete file
fs.unlink("example.txt", (err) => {
    if (err) throw err;
    console.log("File has been deleted");
});