import * as yup from 'yup';

// Matches name@example.com with a 2+ letter ending (e.g. .com, .in, .org).
const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export const registerSchema = yup.object({
  fullName: yup.string().trim().required('Full name is required'),
  email: yup
    .string()
    .trim()
    .required('Email address is required')
    .matches(emailRegex, 'Enter a valid email address'),
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters')
    .matches(/[a-zA-Z]/, 'Password must contain at least one letter')
    .matches(/\d/, 'Password must contain at least one number'),
  confirmPassword: yup
    .string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords must match'),
});
