import { readFile } from "node:fs/promises";
import ts from "typescript";

// These small content/validation modules have no runtime imports. Load their
// compiled source as ESM without changing the application's package format.
export async function loadTypeScript(url) {
  const source = ts.transpileModule(await readFile(url, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  return import(
    `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
  );
}
