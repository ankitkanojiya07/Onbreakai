export const BASE_PATH = '/page'

export function withBasePath(path: string) {
  if (!path) {
    return BASE_PATH
  }

  if (/^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(path) || path.startsWith('#')) {
    return path
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`

  if (normalizedPath === BASE_PATH || normalizedPath.startsWith(`${BASE_PATH}/`)) {
    return normalizedPath
  }

  return `${BASE_PATH}${normalizedPath}`
}
