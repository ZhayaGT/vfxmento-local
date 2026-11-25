# VFXMento agent access

This local workspace has two tools: Texture Forge and Model Workshop. Use the CLI to discover exact IDs, inspect parameters, and create assets. An AI agent can choose generators and parameters itself; no AI service or API key is needed to operate the tools.

Run commands from this repository with `node bin/vfxmento.mjs`. All data results are JSON on stdout; errors use stderr and a nonzero exit code. Catalog commands work without a server. Generation starts an isolated local server and headless Chromium automatically and closes them afterward. Install with `npm ci` and `npm run setup` on Windows, Linux, or macOS. The CLI uses the downloaded Chromium; `BROWSER_PATH` can override its executable.

## Textures

1. Search: `node bin/vfxmento.mjs texture search "smoke" --limit 5`
2. Inspect exact keys, defaults, ranges, and options: `node bin/vfxmento.mjs texture show Smoke`
3. Generate: `node bin/vfxmento.mjs texture generate Glow --size 512 --seed 42 --out ./output/glow.png --project ./output/glow.json`
4. Customize with `--params '{"key":value}'` using keys from `show`, or use `--params-file PATH.json` in PowerShell. UTF-8 BOMs are accepted. Validate first with `texture validate ID --params JSON`.
5. To compose multiple layers, edit the exported project JSON and render it with `texture render --input ./output/composite.json --out ./output/composite.png --size 1024`. The file uses the editor's packed document format; preserve its structure. `--time` selects the animation time in seconds.

`texture categories` lists category IDs; `texture catalog` lists every available generator. The original unprefixed `search`, `show`, `categories`, and `catalog` commands remain supported.

## Meshes

1. Search: `node bin/vfxmento.mjs model search "ring"`
2. Inspect generators, presets, all default parameter keys, and controls: `node bin/vfxmento.mjs model show vfx-sheet`
3. Generate: `node bin/vfxmento.mjs model generate vfx-sheet --preset ring --params-file examples/ring.params.json --format glb --out ./output/ring.glb --project ./output/ring.modelworkshop.json`
4. `model validate GENERATOR --preset PRESET --params JSON` returns the original generator's normalized parameter values. Check those values because generators may clamp or normalize inputs. This command also accepts `--params-file`.
5. Edit the exported project to combine layers, transforms, UV settings, and modifiers, then use `model render --input ./output/combined.modelworkshop.json --format fbx --out ./output/combined.fbx`.

Use `model catalog` for all generators and presets. Supported mesh output formats: `glb`, `obj`, `fbx`, `stl`. Use GLB or FBX for UV and material workflows. `--preview PATH.png` saves the model editor view when generating or rendering. Project files can be opened in the local editor at `/model-workshop/`.

Prefer IDs and keys returned by the CLI over guessing names. Inspect the generated preview or artifact before delivering it. Procedural generators, mesh operations, UV, and exporters are the modules shipped by vfxmento.xyz; the CLI wraps the same runtime. The CLI's single-generator commands do not run fluid simulations or animation bakes; use the editor for those workflows. Large or complex operations need more time and memory.
