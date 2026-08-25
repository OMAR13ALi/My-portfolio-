import { existsSync } from "node:fs";
import { resolve as resolvePath } from "node:path";
import { pathToFileURL } from "node:url";

export async function resolve(specifier, context, nextResolve) {
  if (!specifier.startsWith("@/")) {
    return nextResolve(specifier, context);
  }

  const sourcePath = resolvePath(process.cwd(), specifier.slice(2));
  const resolvedPath = [sourcePath, `${sourcePath}.ts`, `${sourcePath}.tsx`].find(
    (candidate) => existsSync(candidate),
  );

  if (!resolvedPath) {
    return nextResolve(specifier, context);
  }

  return {
    url: pathToFileURL(resolvedPath).href,
    shortCircuit: true,
  };
}
