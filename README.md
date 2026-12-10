# web-worker-template

A simple template that allows speedy creation of a worker. This is built using vite.

## Commands

| code               | description                                                                |
| ------------------ | -------------------------------------------------------------------------- |
| `npm install`      | install dependencies                                                       |
| `nvm use`          | use node version specified in projects .nvmrc file. (NVM needs installing) |
| `npm run test`     | run node:test library                                                      |
| `npm run clean`    | clean project using prettier                                               |
| `npm run validate` | validate code using typescript compiler. Does not generate files           |
| `npm run build`    | build ES module using typescript compiler                                  |

## Usage Instructions

### Update the project names

You will need to give your worker a unique name. You will need to search for `web-worker-template` just replace all instances with your new name. This name should be the name of your project and package.json project name.

- package.json
- vite.config.ts
- index.test.ts
- index.ts

### Add worker to a vite website

Its assumed that you need multiple of these. So I have written a helper function that will let you add multiple workers.

A web worker is a separate js file from your app, so my helper function copies the working into you public folder.

You will also need to ignore the file in git and possibly prettier adn lint.

Add the following function within you `vite.config.ts` project.

```typescript
import fs from "node:fs";
import path from "node:path";

function copyWorkersPlugin(workerPackages: string[]) {
  return {
    name: "copy-web-workers",
    buildStart() {
      for (const pkg of workerPackages) {
        const distDir = path.dirname(require.resolve(pkg));
        const parts = pkg.split("/");
        const projectName = pkg.startsWith("@") ? parts[1] : parts[0];
        const targetDir = path.resolve("public", projectName);

        // Remove stale files from previous builds before copying
        fs.rmSync(targetDir, { recursive: true, force: true });
        fs.mkdirSync(targetDir, { recursive: true });
        fs.cpSync(distDir, targetDir, {
          recursive: true,
          filter: (src) => !path.basename(src).startsWith("index."),
        });
      }
    },
  };
}
```

then add to you plugins section in `vite.config.ts`.

```typescript
    plugins: [
      vue(),
      copyWorkersPlugin(["@web-worker-template/web.worker.js"]),
    ],

```

in `.gitignore`

```txt
public/web-worker-*
```
