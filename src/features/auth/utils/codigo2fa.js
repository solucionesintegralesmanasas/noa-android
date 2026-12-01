/**
 * Formato aceptado en la verificación 2FA: TOTP de 6 dígitos o código de
 * recuperación alfanumérico (el backend distingue ambos por el formato).
 */
export const CODIGO_2FA_RE = /^(\d{6}|[A-Za-z0-9-]{8,24})$/;

/** ¿El texto parece un código 2FA válido? */
export const esCodigo2faValido = (codigo) => CODIGO_2FA_RE.test(String(codigo || '').trim());
