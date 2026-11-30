/**
 * Utility functions for input sanitization and validation
 */

export function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function sanitizeHeader(str) {
  if (!str) return "";
  // Strip carriage return and line feed characters to prevent email header injection
  return String(str).replace(/[\r\n]/g, " ").trim();
}

export function isValidEmail(email) {
  if (!email || typeof email !== "string") return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(email.trim()) && email.length <= 150;
}

export function isValidMobile(phone) {
  if (!phone || typeof phone !== "string") return false;
  // Accepts standard international/Indian phone numbers (e.g. +91 9876543210, 09876543210, 9876543210)
  const phoneRegex = /^(\+?\d{1,4}[ -]?)?(\(?\d{2,5}\)?[ -]?)?[\d -]{6,15}$/;
  const digitsOnly = phone.replace(/\D/g, "");
  return phoneRegex.test(phone.trim()) && digitsOnly.length >= 8 && digitsOnly.length <= 15;
}
