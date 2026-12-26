/** The Node functions the tests use, so that they don't need all of `@types/node`. */
declare module 'node:fs' {
  export function existsSync(path: string): boolean;
  export function readdirSync(path: string): string[];
}
