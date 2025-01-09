function hasRole(token, requiredRole) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1])); // Dekodowanie payloadu JWT
    const roles =
      payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

    // Sprawdzenie, czy roles istnieje i czy zawiera wymaganą rolę
    if (Array.isArray(roles)) {
      return roles.includes(requiredRole); // Dla tablicy ról
    } else if (typeof roles === "string") {
      return roles === requiredRole; // Dla pojedynczej roli
    }

    return false;
  } catch (error) {
    console.error("Invalid token format", error);
    return false;
  }
}

export default hasRole;
