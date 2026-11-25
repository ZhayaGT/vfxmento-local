# Connecting an AI agent

Install the application with `npm ci` and `npm run setup` first. Point the agent at the repository and [AGENTS.md](../AGENTS.md). The application itself does not call an LLM or need an API key. The agent uses its own model to choose assets and calls the local CLI to execute those decisions.

## The working sequence

1. Search the texture or model catalog with descriptive words.
2. Read `show ID` to find defaults, valid keys, ranges, presets, and controls.
3. Choose parameters that fit the requested effect; use the exact discovered IDs.
4. Validate parameters, generate assets, and save the project alongside the output.
5. Inspect the generated file or model preview before delivering it. Report the output paths.

Catalog commands return JSON without starting a browser. Generation and model validation launch an isolated local browser. Successful data results use stdout; failures write to stderr and exit nonzero. Allow up to a few minutes for complex meshes and cold browser startup.

## Run from any folder

Use an absolute path to the CLI and parameter file when the agent's working directory is elsewhere. Output paths are relative to the agent's current directory unless absolute paths are provided.

```powershell
node 'C:\Tools\vfxmento-local\bin\vfxmento.mjs' model show vfx-sheet
node 'C:\Tools\vfxmento-local\bin\vfxmento.mjs' model generate vfx-sheet --preset ring --params-file 'C:\Tools\vfxmento-local\examples\ring.params.json' --out 'C:\My Project\Assets\VFX\ring.glb' --project 'C:\My Project\Assets\VFX\ring.json'
```

## Call from Node.js

Use an argument array with `shell: false`; keep JSON values and paths separate from shell syntax. This works on Windows, Linux, and macOS.

```js
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execute = promisify(execFile);
const cli = 'C:/Tools/vfxmento-local/bin/vfxmento.mjs';
const { stdout } = await execute(process.execPath, [
  cli, 'model', 'generate', 'vfx-sheet',
  '--preset', 'ring',
  '--params', JSON.stringify({ sweep: 220, segments: 32 }),
  '--out', 'C:/My Project/Assets/VFX/ring.glb',
  '--project', 'C:/My Project/Assets/VFX/ring.json',
], { shell: false, timeout: 180_000, maxBuffer: 10 * 1024 * 1024 });
console.log(JSON.parse(stdout));
```

Use `--params-file` for agents that invoke a PowerShell shell rather than a process API. This accepts a JSON object and cannot be combined with `--params`.

## Output and capabilities

- `texture generate`: one procedural layer → PNG; `--project` saves its editable document. `--seed`, `--time`, and `--size` select reproducible render inputs.
- `texture render`: a project JSON → PNG; useful for composed procedural layers. Keep the exported project structure intact.
- `model generate`: a generator/preset → GLB, OBJ, FBX, or STL; `--project` saves an editable model document.
- `model render`: an existing model project → a mesh file, including its layers and document settings.
- `model validate`: returns the original generator's normalized parameters. Check the result because values may be clamped or normalized.
- `--preview` on model generation/rendering saves the model editor view to a PNG path. Create its parent folder first.

GLB and FBX support UV/material workflows. STL only carries mesh geometry. Fluid simulation and animation bakes use the interactive editor; the CLI does not automate them. Imported images may need their accompanying assets when reopening projects. Output paths and JSON summaries are the contract for downstream Unity or other tool integrations; this package does not automatically modify a Unity project.
