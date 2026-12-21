// Adapted from nimaldanyathk/repo-verse @ caf4ab1. Local avatar for GitHub's SVG image context.
import {readFileSync, writeFileSync} from 'node:fs';
import {generateUniverse} from './planet-generator.mts';
import {generateUniverse3DSVG} from './svg-3d-generator.mts';
const cfg = JSON.parse(readFileSync('config.json','utf8'));
const repos = JSON.parse(readFileSync(0,'utf8')).filter(r => cfg.showcase.includes(r.name));
const xml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const avatarUrl = 'data:image/jpeg;base64,' + readFileSync(cfg.photo).toString('base64');
const planets = generateUniverse(repos).map(p=>({...p, language:xml(p.language || 'N/A'), name:xml(p.name === "S2-VLA" ? "S²-VLA" : p.name),html_url:xml(p.html_url)}));
const svg = generateUniverse3DSVG({name:xml(cfg.name), avatarUrl},planets);
writeFileSync('assets/universe.svg', svg.trim().replace(/[ \t]+$/gm, '')+'\n');
