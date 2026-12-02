// Local mode: the map lives in a JSON file on the person's computer.
// The dev server reads and writes that file and tells the browser when someone else
// (usually the person's AI assistant) changes it. Only `npm run dev` uses this; a
// static build has no map file.
import fs from 'node:fs';
import path from 'node:path';
import {validateGraph} from './schema.js';

export const defaultMapFile = 'maps/map.json';

export function mapFilePlugin({root = process.cwd(), file = process.env.MAP_FILE || defaultMapFile} = {}) {
  const target = path.resolve(root, file);
  const shown = path.relative(root, target) || target;
  let lastWritten = null;
  const clients = new Set();
  const read = () => { try { return fs.readFileSync(target, 'utf8'); } catch { return null; } };
  const check = text => { const data = JSON.parse(text); validateGraph(data); return data; };
  const sameOrigin = req => !req.headers.origin || req.headers.origin === `http://${req.headers.host}`;
  const send = (res, status, body) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(body)); };

  return {
    name: 'map-file',
    apply: 'serve',
    configureServer(server) {
      fs.mkdirSync(path.dirname(target), {recursive: true});
      // Polling survives editors and AI tools that replace the file instead of writing in place.
      fs.watchFile(target, {interval: 300}, () => {
        const text = read();
        if (text === null || text === lastWritten) return;
        let payload;
        try { check(text); payload = {text}; } catch (e) { payload = {error: e.message}; }
        for (const res of clients) res.write(`data: ${JSON.stringify(payload)}\n\n`);
      });
      server.httpServer?.once('close', () => fs.unwatchFile(target));

      server.middlewares.use('/api/map', (req, res) => {
        if (!sameOrigin(req)) return send(res, 403, {error: 'Request not allowed.'});
        const route = (req.url || '/').split('?')[0];
        if (req.method === 'GET' && route === '/events') {
          res.writeHead(200, {'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive'});
          res.write(': connected\n\n');
          clients.add(res);
          req.on('close', () => clients.delete(res));
          return;
        }
        if (req.method === 'GET' && route === '/') {
          const text = read();
          if (text === null) return send(res, 200, {file: shown, text: null});
          try { check(text); return send(res, 200, {file: shown, text}); } catch (e) { return send(res, 200, {file: shown, text: null, error: e.message}); }
        }
        if (req.method === 'PUT' && route === '/') {
          let body = '';
          req.setEncoding('utf8');
          req.on('data', chunk => { body += chunk; if (body.length > 600000) req.destroy(); });
          req.on('end', () => {
            try { check(body); } catch (e) { return send(res, 400, {error: e.message}); }
            const temp = `${target}.${process.pid}.tmp`;
            fs.writeFileSync(temp, body);
            fs.renameSync(temp, target);
            lastWritten = body;
            send(res, 200, {file: shown});
          });
          return;
        }
        send(res, 405, {error: 'Method not allowed.'});
      });
    },
  };
}
