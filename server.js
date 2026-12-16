const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const routes = {
  '/': 'index.html',
  '/about': 'about.html',
  '/contact': 'contact.html',
};

function sendFile(res, filePath, contentType, status) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('500 Internal Server Error');
    }
    res.writeHead(status, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  console.log(req.method + ' ' + req.url);

  if (req.url === '/style.css') {
    return sendFile(
      res,
      path.join(__dirname, 'public', 'style.css'),
      'text/css; charset=utf-8',
      200
    );
  }

  const file = routes[req.url];
  if (file) {
    sendFile(
      res,
      path.join(__dirname, 'views', file),
      'text/html; charset=utf-8',
      200
    );
  } else {
    sendFile(
      res,
      path.join(__dirname, 'views', '404.html'),
      'text/html; charset=utf-8',
      404
    );
  }
});

server.listen(PORT, () => {
  console.log('K-Vault running at http://localhost:' + PORT);
});