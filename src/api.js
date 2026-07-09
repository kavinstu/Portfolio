// Compatibility shim: keeps the same import surface the UI already uses
// (fetchPortfolio, login, verifyToken, saveSection, uploadImage, changePassword,
// assetUrl) but everything now runs against localStorage — no backend, no network.
export {
  fetchPortfolio,
  login,
  verifyToken,
  saveSection,
  uploadImage,
  changePassword,
} from "./lib/store";

// Images are stored as data URLs (or a full http(s) URL if the user pasted one),
// so there's nothing to prefix — just pass it straight through.
export function assetUrl(path) {
  return path || "";
}
