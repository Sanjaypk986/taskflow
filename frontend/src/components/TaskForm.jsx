import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Popover from '@mui/material/Popover';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { taskSchema } from '../schemas/taskSchema.js';

const initialValues = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Pending',
  dueDate: '',
};

const labelSx = {
  fontSize: '0.75rem',
  fontWeight: 600,
  letterSpacing: '0.04em',
  color: 'text.secondary',
  textTransform: 'uppercase',
};

const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDueDate(value) {
  if (!value) return '';
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const formatted = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return `${formatted} (${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}-${year})`;
}

function TaskForm({
  defaultValues = initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Save Task',
}) {
  const today = new Date();
  const todayString = toDateString(today);
  const [calendarAnchor, setCalendarAnchor] = useState(null);
  const [viewMonth, setViewMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const {
    control,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = useForm({
    resolver: yupResolver(taskSchema),
    mode: 'onTouched',
    defaultValues,
  });

  const titleLength = (watch('title') || '').length;
  const descriptionLength = (watch('description') || '').length;

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = viewMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const dayCells = [
    ...Array.from({ length: firstDayOfWeek }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2.25}>
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
            <Typography component="label" htmlFor="task-title" sx={labelSx}>
              Title
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {titleLength} / 100
            </Typography>
          </Box>
          <Controller
            name="title"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                id="task-title"
                size="small"
                placeholder="e.g. Finish weekly report"
                fullWidth
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            )}
          />
        </Box>

        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
            <Typography component="label" htmlFor="task-description" sx={labelSx}>
              Description
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {descriptionLength} / 500
            </Typography>
          </Box>
          <Controller
            name="description"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                id="task-description"
                size="small"
                multiline
                rows={3}
                placeholder="Describe what needs to be done"
                fullWidth
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            )}
          />
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: 2,
          }}
        >
          <Box>
            <Typography component="label" htmlFor="task-priority" sx={{ ...labelSx, display: 'block', mb: 0.75 }}>
              Priority
            </Typography>
            <Controller
              name="priority"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  id="task-priority"
                  select
                  size="small"
                  fullWidth
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                >
                  <MenuItem value="Low">
                    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1.25, py: 0.25, borderRadius: 4, bgcolor: (theme) => alpha(theme.palette.taskPriority.Low, 0.14), color: 'taskPriority.Low', fontSize: '0.82rem', fontWeight: 600 }}>
                      <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'taskPriority.Low' }} />
                      Low
                    </Box>
                  </MenuItem>
                  <MenuItem value="Medium">
                    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1.25, py: 0.25, borderRadius: 4, bgcolor: (theme) => alpha(theme.palette.taskPriority.Medium, 0.14), color: 'taskPriority.Medium', fontSize: '0.82rem', fontWeight: 600 }}>
                      <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'taskPriority.Medium' }} />
                      Medium
                    </Box>
                  </MenuItem>
                  <MenuItem value="High">
                    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1.25, py: 0.25, borderRadius: 4, bgcolor: (theme) => alpha(theme.palette.taskPriority.High, 0.14), color: 'taskPriority.High', fontSize: '0.82rem', fontWeight: 600 }}>
                      <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'taskPriority.High' }} />
                      High
                    </Box>
                  </MenuItem>
                </TextField>
              )}
            />
          </Box>

          <Box>
            <Typography component="label" htmlFor="task-status" sx={{ ...labelSx, display: 'block', mb: 0.75 }}>
              Status
            </Typography>
            <Controller
              name="status"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  id="task-status"
                  select
                  size="small"
                  fullWidth
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                >
                  <MenuItem value="Pending">
                    <Box sx={{ display: 'inline-flex', px: 1.25, py: 0.25, borderRadius: 4, bgcolor: (theme) => alpha(theme.palette.taskStatus.Pending, 0.14), color: 'taskStatus.Pending', fontSize: '0.82rem', fontWeight: 600 }}>
                      Pending
                    </Box>
                  </MenuItem>
                  <MenuItem value="In Progress">
                    <Box sx={{ display: 'inline-flex', px: 1.25, py: 0.25, borderRadius: 4, bgcolor: (theme) => alpha(theme.palette.taskStatus['In Progress'], 0.14), color: 'taskStatus.In Progress', fontSize: '0.82rem', fontWeight: 600 }}>
                      In Progress
                    </Box>
                  </MenuItem>
                  <MenuItem value="Completed">
                    <Box sx={{ display: 'inline-flex', px: 1.25, py: 0.25, borderRadius: 4, bgcolor: (theme) => alpha(theme.palette.taskStatus.Completed, 0.14), color: 'taskStatus.Completed', fontSize: '0.82rem', fontWeight: 600 }}>
                      Completed
                    </Box>
                  </MenuItem>
                </TextField>
              )}
            />
          </Box>
        </Box>

        <Box>
          <Typography component="label" htmlFor="task-due-date" sx={{ ...labelSx, display: 'block', mb: 0.75 }}>
            Due Date
          </Typography>
          <Controller
            name="dueDate"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <TextField
                  id="task-due-date"
                  size="small"
                  fullWidth
                  placeholder="Select a due date"
                  value={formatDueDate(field.value)}
                  onClick={(event) => setCalendarAnchor(event.currentTarget)}
                  onBlur={field.onBlur}
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  slotProps={{
                    htmlInput: { readOnly: true, style: { cursor: 'pointer' } },
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <CalendarTodayOutlinedIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <Popover
                  open={Boolean(calendarAnchor)}
                  anchorEl={calendarAnchor}
                  onClose={() => setCalendarAnchor(null)}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                  slotProps={{
                    paper: {
                      sx: { mt: 1, p: 2, width: 290, border: '1px solid', borderColor: 'divider' },
                    },
                  }}
                >
                  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
                    <IconButton
                      size="small"
                      aria-label="Previous month"
                      onClick={() => setViewMonth(new Date(year, month - 1, 1))}
                    >
                      <ChevronLeftIcon fontSize="small" />
                    </IconButton>
                    <Typography variant="body2" fontWeight={600}>
                      {monthLabel}
                    </Typography>
                    <IconButton
                      size="small"
                      aria-label="Next month"
                      onClick={() => setViewMonth(new Date(year, month + 1, 1))}
                    >
                      <ChevronRightIcon fontSize="small" />
                    </IconButton>
                  </Stack>

                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5, textAlign: 'center', mb: 0.5 }}>
                    {weekDays.map((day) => (
                      <Typography key={day} variant="caption" color="text.secondary" fontWeight={600}>
                        {day}
                      </Typography>
                    ))}
                  </Box>

                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5 }}>
                    {dayCells.map((dayNumber, index) => {
                      if (!dayNumber) return <Box key={`empty-${index}`} />;

                      const cellDate = toDateString(new Date(year, month, dayNumber));
                      const isPast = cellDate < todayString;
                      const isSelected = field.value === cellDate;
                      const isToday = cellDate === todayString;

                      return (
                        <Button
                          key={cellDate}
                          size="small"
                          disabled={isPast}
                          onClick={() => {
                            field.onChange(cellDate);
                            setCalendarAnchor(null);
                          }}
                          sx={{
                            minWidth: 0,
                            minHeight: 34,
                            p: 0,
                            borderRadius: 1.5,
                            fontSize: '0.82rem',
                            fontWeight: isSelected || isToday ? 700 : 500,
                            bgcolor: isSelected ? 'primary.main' : 'transparent',
                            color: isSelected ? 'primary.contrastText' : 'text.primary',
                            border: isToday && !isSelected ? '1px solid' : 'none',
                            borderColor: 'primary.main',
                            '&:hover': {
                              bgcolor: isSelected ? 'primary.dark' : 'action.hover',
                            },
                          }}
                        >
                          {dayNumber}
                        </Button>
                      );
                    })}
                  </Box>
                </Popover>
              </>
            )}
          />
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, pt: 1 }}>
          <Button type="button" variant="outlined" disabled={isSubmitting} onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            startIcon={isSubmitting ? <CircularProgress size={16} color="inherit" /> : null}
            endIcon={isSubmitting ? null : <ArrowForwardIcon fontSize="small" />}
          >
            {isSubmitting ? 'Saving...' : submitLabel}
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}

export default TaskForm;
