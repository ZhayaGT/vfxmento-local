# VFXMento Local

Local English editions of **Texture Forge** and **Model Workshop**, with a CLI that an AI agent can use to discover generators, inspect parameters, create assets, and export files.

- Texture Forge: 445 texture generators, layers, masks, filters, PNG export, local project library, and bundled upscaling/interpolation models.
- Model Workshop: 18 generator families, mesh and UV editing, deformation, fracture, and GLB / OBJ / FBX / STL export.
- Agent CLI: JSON output, validation, reproducible texture seeds, saved projects, and headless asset generation.

No AI API key is required. Your agent selects the generator and parameters; the local engine creates the asset.

## Install on Windows

Install **Node.js 22 or newer** from [nodejs.org](https://nodejs.org/en/download) and [Git for Windows](https://git-scm.com/download/win). Open a new PowerShell window after installing them.

```powershell
git clone https://github.com/ZhayaGT/vfxmento-local.git
cd vfxmento-local
npm ci
npm run setup
npm start
```

This repository is private: Git must authenticate to a GitHub account with access. You can also download its ZIP while signed in to GitHub, extract it, and run the npm commands from that folder.

Open:

- Texture Forge: <http://127.0.0.1:4173/texture-forge/>
- Model Workshop: <http://127.0.0.1:4173/model-workshop/>

Keep the terminal open while using the editors. Press **Ctrl+C** to stop the server. Python, Unity, Docker, and a globally installed Chromium are not required. `npm run setup` downloads the Chromium version used by the CLI. The editors can also be opened in Edge or Chrome.

The repository includes sizeable model examples and local ML models. Allow roughly 230 MB for the application files, plus npm dependencies and Chromium. Installing dependencies and Chromium requires internet access; the local asset workflow then runs without the hosted VFXMento service.

## Use from an AI agent

Give the agent the repository folder and ask it to read [AGENTS.md](AGENTS.md). That file describes the supported commands, parameter discovery, output files, and limitations.

Example agent instruction:

> Use VFXMento Local in `C:\Tools\vfxmento-local`. Read its AGENTS.md. Create a slash mesh and a matching texture for Unity. Search the catalogs, inspect parameter keys, generate the files in my requested output folder, and verify the exported assets. Use the CLI directly.

The agent only needs permission to run local Node commands and write output files. Generation commands start and stop their own local server and browser; `npm start` does not need to be running. Read [docs/AI-AGENTS.md](docs/AI-AGENTS.md) for commands from another working directory and a programmatic integration example.

```powershell
node bin/vfxmento.mjs texture search "glow ring" --limit 5
node bin/vfxmento.mjs texture show Glow
node bin/vfxmento.mjs texture generate Glow --size 512 --seed 42 --out output/glow.png --project output/glow.json

node bin/vfxmento.mjs model search "slash"
node bin/vfxmento.mjs model show vfx-sheet
node bin/vfxmento.mjs model generate vfx-sheet --preset ring --params-file examples/ring.params.json --out output/ring.glb --project output/ring.json
node bin/vfxmento.mjs model render --input output/ring.json --format obj --out output/ring.obj
```

Use `--params-file` for JSON parameters in PowerShell. This avoids differences in how Windows PowerShell and PowerShell 7 pass quoted JSON to native programs. `--params` remains available to callers that pass an argument array directly. JSON files with a UTF-8 BOM are accepted.

## Save and move projects

Texture Forge's local library and recovery data live in that browser profile. Download project backups before moving to another computer or clearing browser data. In Model Workshop, use **Save project** and **Open project** in the top navigation. Files exported by the CLI can be reopened in the appropriate editor.

Projects and generated assets in `output/` are ignored by Git. The repository does not sync browser storage or personal output files.

## Other operating systems

The same npm commands work on Linux and macOS. On Linux, if Chromium reports missing system libraries, run `npx playwright-core install --with-deps chromium`. To use an existing browser, set `BROWSER_PATH` to its executable. For example in PowerShell:

```powershell
$env:BROWSER_PATH = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
```

`BROWSER_PATH` overrides the downloaded Chromium. Remove it with `Remove-Item Env:BROWSER_PATH` to return to the default. If port 4173 is occupied, use `$env:PORT = '4174'` before `npm start`, then open port 4174 in the browser.

## Verify the installation

```powershell
npm test
```

This starts an isolated test server and verifies PNG output, GLB geometry and UVs, saved projects, JSON parameter files, paths containing spaces, and invalid parameter rejection. The GitHub Actions workflow runs these tests on Windows and Ubuntu with Node.js 22 and Playwright's Chromium.

Additional UI checks are available with the server running: `node tests/model-workshop-smoke.cjs` and `node tests/local-features.cjs`. The broader `tests/editor-smoke.cjs` also requires `glslangValidator` to compile every assembled shader; it is not required to run the application.

## Scope and provenance

The editors use the browser modules shipped by [vfxmento.xyz](https://vfxmento.xyz/). Texture Forge was synchronized on 23 November 2026 and Model Workshop on 25 November 2026. Local changes provide English labels, project storage, navigation, and the agent CLI. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Hosted accounts, cloud archives, community services, and AI model wishes are not part of this local package. The CLI's generation commands cover procedural textures and static meshes. Fluid simulation, animation baking, and other advanced interactive operations use the editor. A saved project can carry multiple layers, transforms, UV settings, and modifiers; rendering it uses the corresponding original engine.
