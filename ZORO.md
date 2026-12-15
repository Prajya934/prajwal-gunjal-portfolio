# Ask ZORO
The featured Snapdeal card links to the project and opens a project-specific chat. The launcher also works across the site. The assistant selects prepared English responses with keyword matching and a local embedding model. It can misunderstand ambiguous questions. Browser dictation is optional and may send speech to the browser provider. Recruiters review the transcript before sending.

## Sources
Snapdeal answers and the featured report come from https://github.com/Prajya934/snapdeal-automation-framework. Other answers reference the original public/resume.pdf. Keep the two page previews in public/zoro and the answers in zoro-source/facts.js in sync with future PDF updates. Keep topic order stable because widget.txt uses numerical indexes.

## Build
Run npm ci and npm run dev from the repository root. The predev and prebuild scripts use Ternlight Base 0.1.1 to generate vectors, assemble the widget and copy the WebAssembly model. Generated files need no manual editing. See public/zoro/TERN-LICENSE.txt.
