import { z } from "zod";

/**
 * Signup form validation schema using Zod
 * Defines all field validations with custom error messages
 */
export const signupSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .min(2, "Name must be at least 2 characters")
    .trim(),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email format")
    .toLowerCase(),

  executive_title: z
    .string()
    .min(1, "Executive title is required")
    .min(2, "Executive title must be at least 2 characters")
    .trim(),

  organization: z
    .string()
    .min(1, "Organization is required")
    .min(2, "Organization must be at least 2 characters")
    .trim(),

  address: z
    .string()
    .min(1, "Address is required")
    .min(5, "Address must be at least 5 characters")
    .trim(),

  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .refine((pwd) => /[A-Z]/.test(pwd), {
      message: "Password must contain an uppercase letter",
    })
    .refine((pwd) => /[a-z]/.test(pwd), {
      message: "Password must contain a lowercase letter",
    })
    .refine((pwd) => /\d/.test(pwd), {
      message: "Password must contain a number",
    })
    .refine((pwd) => /[@$!%*?&]/.test(pwd), {
      message: "Password must contain a special character (@$!%*?&)",
    }),

  phone_number: z
    .string()
    .min(1, "Phone number is required")
    .refine(
      (phone) => {
        const cleanPhone = phone.replace(/\D/g, "").slice(-10);
        return cleanPhone.length === 10;
      },
      { message: "Phone number must be 10 digits" }
    ),

  profile_image: z
    .instanceof(File)
    .refine((file) => file.type.startsWith("image/"), {
      message: "Please select a valid image file",
    })
    .refine((file) => file.size <= 5 * 1024 * 1024, {
      message: "Image size should be less than 5MB",
    })
    .optional()
    .nullable(),

  organization_logo: z
    .instanceof(File)
    .refine((file) => file.type.startsWith("image/"), {
      message: "Please select a valid image file",
    })
    .refine((file) => file.size <= 5 * 1024 * 1024, {
      message: "Image size should be less than 5MB",
    })
    .optional()
    .nullable(),
});

/**
 * Partial schema for real-time validation (individual fields)
 * Used while user is still typing
 */
export const signupPartialSchema = signupSchema.partial();

/**
 * Validate entire form data
 * @param {Object} data - Form data to validate
 * @returns {Object} { success: boolean, data?: Object, errors?: Object }
 */
export const validateSignupForm = (data) => {
  try {
    const validatedData = signupSchema.parse(data);
    return {
      success: true,
      data: validatedData,
      errors: null,
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const fieldErrors = {};
      error.errors.forEach((err) => {
        const fieldName = err.path[0];
        if (!fieldErrors[fieldName]) {
          fieldErrors[fieldName] = err.message;
        }
      });
      return {
        success: false,
        data: null,
        errors: fieldErrors,
      };
    }
    return {
      success: false,
      data: null,
      errors: { form: "Validation failed" },
    };
  }
};

/**
 * Validate a single field (for real-time validation)
 * @param {string} fieldName - Field name to validate
 * @param {*} value - Field value to validate
 * @returns {Object} { valid: boolean, error?: string }
 */
export const validateSignupField = (fieldName, value) => {
  try {
    const fieldSchema = signupSchema.pick({ [fieldName]: true });
    fieldSchema.parse({ [fieldName]: value });
    return {
      valid: true,
      error: null,
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstError = error.errors[0];
      return {
        valid: false,
        error: firstError?.message || "Invalid value",
      };
    }
    return {
      valid: false,
      error: "Validation failed",
    };
  }
};

/**
 * Get password requirements validation status
 * @param {string} password - Password to check
 * @returns {Object} Validation status for each requirement
 */
export const validatePasswordRequirements = (password) => ({
  length: password.length >= 8,
  uppercase: /[A-Z]/.test(password),
  lowercase: /[a-z]/.test(password),
  number: /\d/.test(password),
  special: /[@$!%*?&]/.test(password),
});

/**
 * Get phone validation status
 * @param {string} phoneNumber - Phone number to validate
 * @returns {boolean} Whether phone is valid
 */
export const validatePhoneNumber = (phoneNumber) => {
  const cleanPhone = phoneNumber.replace(/\D/g, "").slice(-10);
  return cleanPhone.length === 10;
};

export default signupSchema;
