import * as yup from 'yup';

// Matches name@example.com with a 2+ letter ending (e.g. .com, .in, .org).
const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required('Email address is required')
    .matches(emailRegex, 'Enter a valid email address'),
  password: yup.string().required('Password is required'),
});
