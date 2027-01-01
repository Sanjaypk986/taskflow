import * as yup from 'yup';

function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const taskSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required('Title is required')
    .max(100, 'Title must be at most 100 characters'),
  description: yup
    .string()
    .trim()
    .required('Description is required')
    .max(500, 'Description must be at most 500 characters'),
  priority: yup
    .string()
    .oneOf(['Low', 'Medium', 'High'], 'Select a valid priority')
    .required('Priority is required'),
  status: yup
    .string()
    .oneOf(['Pending', 'In Progress', 'Completed'], 'Select a valid status')
    .required('Status is required'),
  dueDate: yup
    .string()
    .required('Due date is required')
    .test('not-in-past', 'Due date cannot be before today', (value) => {
      if (!value) return true;
      return value >= getTodayString();
    }),
});
