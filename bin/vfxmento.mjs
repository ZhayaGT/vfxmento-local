#!/usr/bin/env node
import { TYPES, CATEGORIES, TAG_GROUPS } from '../texture-forge/js/generators.js';
import { englishLabels } from '../texture-forge/js/english-labels.js';
import { typeDescriptions, readableTypeName } from '../texture-forge/js/english-catalog.js';

if (process.argv[2] === 'model') { await import('./model-cli.mjs'); process.exit(process.exitCode || 0); }
if (process.argv[2] === 'texture' && ['generate','validate','render'].includes(process.argv[3])) { await import('./texture-cli.mjs'); process.exit(process.exitCode || 0); }
if (process.argv[2] === 'texture') process.argv.splice(2,1);

const categoryNames = Object.fromEntries(CATEGORIES.map(({ id }) => [id, readableTypeName(id).replace(/^./, letter => letter.toUpperCase())]));
const readableKey = key => readableTypeName(key).replace(/^./, letter => letter.toUpperCase());
const text = value => String(value ?? '').toLocaleLowerCase('en');
const tokens = value => text(value).trim().split(/\s+/).filter(Boolean);
const display = type => ({
  id: type.id,
  name: readableTypeName(type.id),
  category: type.cat,
  description: typeDescriptions[type.id] ?? '',
});
const detail = type => ({
  ...display(type),
  parameters: (type.params ?? []).map(param => ({
    key: param.k,
    label: englishLabels[param.label] ?? readableKey(param.k),
    kind: param.kind,
    default: param.def,
    ...(param.min === undefined ? {} : { min: param.min }),
    ...(param.max === undefined ? {} : { max: param.max }),
    ...(param.step === undefined ? {} : { step: param.step }),
    ...(param.options === undefined ? {} : { options: param.options.map((option, index) => ({
      value: index,
      label: englishLabels[option] ?? (/\p{Script=Han}/u.test(String(option)) ? `Option ${index}` : option),
    })) }),
  })),
});
const usage = `VFXMento local asset CLI

  vfxmento model catalog|search|show|validate|generate|render
  vfxmento texture generate ID [--params JSON | --params-file FILE] --out FILE
  vfxmento texture validate ID --params JSON

Usage:
  vfxmento search <words> [--category ID] [--limit N]
  vfxmento show <texture-id>
  vfxmento categories
  vfxmento catalog [--category ID]

All results are JSON on stdout. Errors go to stderr. Search matches IDs,
English names/descriptions, categories, and catalog tags. Catalog commands need no server. Generation starts its own local browser runtime.`;

function fail(message, code = 2) {
  process.stderr.write(`${message}\n`);
  process.exit(code);
}

const [command, ...args] = process.argv.slice(2);
if (!command || command === 'help' || command === '--help') {
  console.log(usage);
  process.exit(0);
}

function option(name, fallback) {
  const index = args.indexOf(name);
  if (index < 0) return fallback;
  const value = args[index + 1];
  if (!value || value.startsWith('--')) fail(`Missing value for ${name}`);
  args.splice(index, 2);
  return value;
}

const category = option('--category');
const limitValue = option('--limit', '20');
const limit = Number(limitValue);
if (!Number.isInteger(limit) || limit < 1 || limit > 445) fail('--limit must be an integer from 1 to 445');
if (category && !CATEGORIES.some(item => item.id === category)) fail(`Unknown category: ${category}`);
const available = TYPES.filter(type => !category || type.cat === category);
let result;

switch (command) {
  case 'categories':
    if (args.length || category) fail('categories takes no arguments');
    result = CATEGORIES.map(item => ({ id: item.id, name: categoryNames[item.id], count: TYPES.filter(type => type.cat === item.id).length }));
    break;
  case 'catalog':
    if (args.length) fail(`Unexpected argument: ${args[0]}`);
    result = available.map(display);
    break;
  case 'show': {
    if (args.length !== 1) fail('show requires exactly one texture ID');
    const found = available.find(type => text(type.id) === text(args[0]));
    if (!found) fail(`Texture not found: ${args[0]}`, 1);
    result = detail(found);
    break;
  }
  case 'search': {
    if (!args.length) fail('search requires one or more words');
    const query = tokens(args.join(' '));
    const matches = available.map(type => {
      const item = display(type);
      const tags = TAG_GROUPS.filter(group => group.types.includes(type.id)).flatMap(group => group.terms).join(' ');
      const fields = [type.id, item.name, item.category, item.description, tags].map(text);
      const hits = query.filter(word => fields.some(field => field.includes(word)));
      if (!hits.length) return null;
      const score = (hits.length === query.length ? 30 : 0) + hits.reduce((sum, word) => sum + (text(type.id) === word ? 100 : text(type.id).includes(word) ? 20 : text(item.name).includes(word) ? 10 : text(item.description).includes(word) ? 3 : 1), 0);
      return { item, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id));
    result = { query: args.join(' '), total: matches.length, results: matches.slice(0, limit).map(match => match.item) };
    break;
  }
  default: fail(`Unknown command: ${command}\n${usage}`);
}

console.log(JSON.stringify(result, null, 2));
