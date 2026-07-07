const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);
    
    // Parse URL path
    let urlPath;
    try {
        urlPath = decodeURIComponent(req.url.split('?')[0]);
    } catch (e) {
        urlPath = req.url.split('?')[0];
    }
    
    // API endpoint to serve image file list dynamically for a given collection
    if (urlPath === '/api/images') {
        const urlParams = new URL(req.url, `http://${req.headers.host}`);
        const collection = urlParams.searchParams.get('collection');
        
        let folderName = '';
        if (collection === 'scented') {
            folderName = 'scented';
        } else if (collection === 'gift-hampers' || collection === 'hampers') {
            folderName = 'gift hampers';
        } else if (collection === 'home-decor' || collection === 'decor') {
            folderName = 'home decor';
        } else if (collection === 'festival' || collection === 'festives') {
            folderName = 'festival';
        }
        
        if (!folderName) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid or missing collection parameter' }));
            return;
        }
        
        const dirPath = path.join(__dirname, 'assets', folderName);
        fs.readdir(dirPath, (err, files) => {
            if (err) {
                console.error(`Failed to read folder: ${dirPath}`, err);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Failed to read collection directory', images: [] }));
                return;
            }
            const imageExts = ['.jpg', '.jpeg', '.png', '.webp', '.svg'];
            const images = files
                .filter(file => imageExts.includes(path.extname(file).toLowerCase()))
                .sort();
            
            // Swap first 4 and last 4 items for scented collection
            if (collection === 'scented' && images.length >= 8) {
                const len = images.length;
                for (let i = 0; i < 4; i++) {
                    const temp = images[i];
                    images[i] = images[len - 4 + i];
                    images[len - 4 + i] = temp;
                }
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ images }));
        });
        return;
    }

    let filePath = path.join(__dirname, urlPath === '/' ? 'index.html' : urlPath);
    
    // Normalize path to prevent directory traversal
    filePath = path.normalize(filePath);
    if (!filePath.startsWith(__dirname)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('Forbidden');
        return;
    }
    
    fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found');
            return;
        }
        
        let ext = path.extname(filePath).toLowerCase();
        let contentType = MIME_TYPES[ext] || 'application/octet-stream';
        
        res.writeHead(200, { 'Content-Type': contentType });
        
        const stream = fs.createReadStream(filePath);
        stream.pipe(res);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
