// Email validation regex
export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

// Phone validation regex for Indian numbers
export const PHONE_REGEX = /^(\+91\s?)?[6-9]\d{9}$/

// Validation functions
export const validateEmail = (email: string): boolean => {
  return EMAIL_REGEX.test(email)
}

export const validatePhone = (phone: string): boolean => {
  return PHONE_REGEX.test(phone)
}

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0
}

export const validateMinLength = (value: string, minLength: number): boolean => {
  return value.trim().length >= minLength
}

export const validateMaxLength = (value: string, maxLength: number): boolean => {
  return value.trim().length <= maxLength
}
