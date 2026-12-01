// Real Windows 7 files dropped into src/assets/win7/ replace the drawn originals.
// See src/assets/win7/README.md for the file names. A missing file just falls back.
const files = import.meta.glob('./assets/win7/**/*.{png,jpg,jpeg,gif,webp,svg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

export const win7 = (name: string): string | undefined =>
  Object.entries(files).find(([path]) => path.replace(/\.\w+$/, '') === `./assets/win7/${name}`)?.[1]
