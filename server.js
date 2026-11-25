const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

// Serves the project folder by default, or another folder if given (e.g. `node server.js dist`).
const root = path.resolve(__dirname, process.argv[2] || '.');
const port = Number(process.env.PORT) || 3000;
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.pdf': 'application/pdf',
};

const server = http.createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end('Method not allowed');
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400);
    response.end('Bad request');
    return;
  }

  const filePath = path.resolve(root, `.${pathname}`);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  const requestedPath = pathname.endsWith('/')
    ? path.join(filePath, 'index.html')
    : filePath;

  fs.stat(requestedPath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }

    response.writeHead(200, {
      'Content-Length': stats.size,
      'Content-Type': contentTypes[path.extname(requestedPath).toLowerCase()] || 'application/octet-stream',
    });

    if (request.method === 'HEAD') {
      response.end();
      return;
    }

    const file = fs.createReadStream(requestedPath);
    file.on('error', (error) => {
      console.error(`Unable to serve ${requestedPath}:`, error);
      response.destroy(error);
    });
    file.pipe(response);
  });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Local site running at http://localhost:${port}`);
});
