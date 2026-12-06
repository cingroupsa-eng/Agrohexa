import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Indica si un archivo existe en /public (solo en el servidor / build).
 * Sirve para mostrar placeholders cuando todavía no se cargaron fotos o videos,
 * sin generar errores 404 en la consola.
 */
export function assetExists(publicPath: string): boolean {
  return existsSync(path.join(process.cwd(), "public", publicPath.replace(/^\//, "")));
}
