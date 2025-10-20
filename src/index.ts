import { statSync } from "node:fs";
import { loadEnvFile } from "node:process";

/**
 * Loads the environment variables from a .env file into `process.env`.
 *
 * By default, it loads a file named `.env` in the current working directory. To
 * load a specific .env file, specify its path.
 *
 * This function works exactly like `process.loadEnvFile` except that it does
 * not throw an error if the file doesn't exist.
 *
 * For information on the format for .env files, see
 * [DotEnv](https://nodejs.org/docs/latest-v25.x/api/environment_variables.html#dotenv).
 *
 * @param path The path to the .env file. Defaults to `".env"`.
 */
export function dotenv(path: string | URL | Buffer = ".env") {
  if (statSync(path, { throwIfNoEntry: false })?.isFile()) {
    loadEnvFile(path);
  }
}
