// npm run check [file]: validates a map file and says exactly what to fix.
import {readFileSync} from 'node:fs';
import {validateGraph} from '../server/schema.js';
import {defaultMapFile} from '../server/map-file.js';

const file = process.argv[2] || process.env.MAP_FILE || defaultMapFile;
let text;
try { text = readFileSync(file, 'utf8'); } catch { console.error(`${file} does not exist yet. Start the editor with npm run dev and let the page load, or write the file yourself.`); process.exit(1); }
let data;
try { data = JSON.parse(text); } catch (e) { console.error(`${file} is not valid JSON: ${e.message}`); process.exit(1); }
try {
  const map = validateGraph(data);
  console.log(`${file} is a valid map: ${map.nodes.length} cards, ${map.edges.length} connections.`);
} catch (e) { console.error(`${file}: ${e.message}`); process.exit(1); }
