export function navigate(path) {
  const english = /^\/en(?:\/|$)/.test(window.location.pathname)
  window.location.href = english && path.startsWith("/") && !path.startsWith("//") && !/^\/en(?:\/|$)/.test(path) ? "/en" + path : path
}
