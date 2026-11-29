export function digits(value) {
  return String(value || '').replace(/\D/g, '');
}

export function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

export function validPhone(value) {
  const phone = digits(value);
  return phone.length === 10 || (phone.length === 11 && (phone.startsWith('7') || phone.startsWith('8')));
}

export function validPassword(value) {
  return value.length >= 8 && /\d/.test(value) && /[A-Za-zА-Яа-яЁё]/.test(value);
}
