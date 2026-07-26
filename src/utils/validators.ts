export const isValidEmail = (value: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

export const hasText = (value: string): boolean => {
  return value.trim().length > 0;
};
