// validation.ts

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateRegisterData(email: string, username: string, password: string): string[] {
  const errors: string[] = [];

  if (!email) errors.push('Email обязателен');
  else if (!validateEmail(email)) errors.push('Некорректный формат email');

  if (!username) errors.push('Имя пользователя обязательно');
  else if (username.length < 5) errors.push('Имя должно быть не менее 5 символов');

  if (!password) errors.push('Пароль обязателен');
  else if (password.length < 8) errors.push('Пароль должен быть не менее 8 символов');

  return errors;
}

export function validateLoginData(email: string, password: string): string[] {
  const errors: string[] = [];

  if (!email) errors.push('Email обязателен');
  else if (email.length < 5) errors.push('Email должен содержать не менее 5 символов');

  if (!password) errors.push('Пароль обязателен');
  else if (password.length < 8) errors.push('Пароль должен содержать не менее 8 символов');

  return errors;
}