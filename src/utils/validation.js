/**
 * Validation utility functions
 * Centralized validation logic
 */

import { VALIDATION } from '@/src/config/constants';

/**
 * Validate email format
 */
export const validateEmail = (email) => {
  return VALIDATION.EMAIL.PATTERN.test(email);
};

/**
 * Validate password strength
 */
export const validatePassword = (password) => {
  const requirements = {
    length: password.length >= VALIDATION.PASSWORD.MIN_LENGTH,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[@$!%*?&]/.test(password),
  };

  return {
    isValid: Object.values(requirements).every(Boolean),
    requirements,
  };
};

/**
 * Validate phone number
 */
export const validatePhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  return (
    cleaned.length >= VALIDATION.PHONE.MIN_LENGTH &&
    cleaned.length <= VALIDATION.PHONE.MAX_LENGTH
  );
};

/**
 * Validate file size
 */
export const validateFileSize = (file) => {
  return file.size <= VALIDATION.PROFILE_IMAGE.MAX_SIZE;
};

/**
 * Validate file type
 */
export const validateFileType = (file) => {
  return VALIDATION.PROFILE_IMAGE.ALLOWED_TYPES.includes(file.type);
};

/**
 * Validate file (size + type)
 */
export const validateFile = (file) => {
  if (!validateFileSize(file)) {
    return {
      isValid: false,
      error: 'File size exceeds 5MB limit',
    };
  }

  if (!validateFileType(file)) {
    return {
      isValid: false,
      error: 'Invalid file type. Allowed types: JPEG, PNG, GIF, WebP',
    };
  }

  return { isValid: true };
};

/**
 * Validate form data object
 */
export const validateFormData = (data, requiredFields = []) => {
  const errors = {};

  requiredFields.forEach((field) => {
    if (!data[field] || (typeof data[field] === 'string' && !data[field].trim())) {
      errors[field] = `${field} is required`;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export default {
  validateEmail,
  validatePassword,
  validatePhone,
  validateFileSize,
  validateFileType,
  validateFile,
  validateFormData,
};
