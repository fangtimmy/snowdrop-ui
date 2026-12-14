/// <reference types="vite/client" />

declare module '*.md?prose' {
  const html: string;
  export default html;
}
