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
  '.mp4': 'video/mp4',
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

    const type = contentTypes[path.extname(requestedPath).toLowerCase()] || 'application/octet-stream';

    // Browsers ask for videos in pieces ("Range" requests) so they can start playing and skip around
    let start = 0;
    let end = stats.size - 1;
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || '');
    if (range && (range[1] || range[2])) {
      if (range[1]) {
        start = Number(range[1]);
        if (range[2]) end = Math.min(Number(range[2]), end);
      } else {
        start = Math.max(0, stats.size - Number(range[2]));
      }
      if (start > end) {
        response.writeHead(416, { 'Content-Range': `bytes */${stats.size}` });
        response.end();
        return;
      }
      response.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stats.size}`,
        'Content-Length': end - start + 1,
        'Content-Type': type,
        'Accept-Ranges': 'bytes',
      });
    } else {
      response.writeHead(200, { 'Content-Length': stats.size, 'Content-Type': type, 'Accept-Ranges': 'bytes' });
    }

    if (request.method === 'HEAD') {
      response.end();
      return;
    }

    const file = fs.createReadStream(requestedPath, { start, end });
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
