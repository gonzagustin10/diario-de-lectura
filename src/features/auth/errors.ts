/** Traduce los errores de Supabase Auth a mensajes claros en español. */
export function authErrorMessage(error: { code?: string; message?: string; status?: number }) {
  switch (error.code) {
    case "invalid_credentials":
      return "Email o contraseña incorrectos.";
    case "email_not_confirmed":
      return "Todavía no confirmaste tu email. Revisá tu bandeja de entrada.";
    case "user_already_exists":
    case "email_exists":
      return "Ya existe una cuenta con ese email. Probá iniciar sesión.";
    case "weak_password":
      return "Esa contraseña es muy débil. Probá con una más larga.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Pediste demasiados emails seguidos. Esperá unos minutos y volvé a intentar.";
    case "signup_disabled":
      return "El registro está desactivado por ahora.";
    case "otp_expired":
      return "El enlace venció o ya se usó. Pedí uno nuevo.";
    default:
      return "No pudimos completar la acción. Probá de nuevo en un momento.";
  }
}
