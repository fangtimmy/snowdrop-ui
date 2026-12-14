/// <reference types="vite/client" />

declare module '*.md?prose' {
  const html: string;
  export default html;
}

declare module '*.md?tokens' {
  const names: string[];
  export default names;
}
