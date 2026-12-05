/* __PREVIEW__ and __ASSETS__ are set by build.mjs. The preview build inlines every file into one HTML page. */
export const PREVIEW = __PREVIEW__
const inlined = __ASSETS__
export const asset = (path) => inlined[path] || path
