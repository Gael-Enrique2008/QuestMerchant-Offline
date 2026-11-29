export function navigate(path) {
    const english = /^\/en(?:\/|$)/.test(window.location.pathname)
        const localized = path === "/" || /^\/producto\/[^/]+\/?$/.test(path)
        window.location.href = english && localized ? "/en" + path : path
}