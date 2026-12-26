// Reads the JWT expiry only. The backend still has to verify the signature.
export function isExpired(token) {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(payload));
    return exp ? exp * 1000 <= Date.now() : false;
  } catch {
    return false; // not a JWT, leave the decision to the backend
  }
}
