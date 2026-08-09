// Ambient module declarations for Strudel packages, which ship as ESM
// without bundled type definitions. Declaring them keeps the audio engine's
// dynamic imports type-safe without changing any runtime behavior.
declare module '@strudel/core';
declare module '@strudel/mini';
declare module '@strudel/transpiler';
