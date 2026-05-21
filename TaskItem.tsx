import React from 'react';
import { Card, CardContent, Typography, Checkbox, Chip, Box } from '@mui/material';
import { ITask, PriorityType } from './types';

interface TaskItemProps {
  task: ITask;
  onToggleDone: (id: number) => void; // Добавляем проп для переключения статуса
}

const getPriorityColor = (priority: PriorityType) => {
  switch (priority) {
    case 'high': return 'error';
    case 'normal': return 'warning';
    case 'low': return 'success';
    default: return 'default';
  }
};

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleDone }) => {
  return (
    <Card sx={{ mb: 2, opacity: task.isDone ? 0.6 : 1, transition: 'opacity 0.3s' }}>
      <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1, '&:last-child': { pb: 1 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Чекбокс теперь активен и вызывает функцию переключения */}
          <Checkbox 
            checked={task.isDone} 
            onChange={() => onToggleDone(task.id)} 
          />
          
          <Typography 
            variant="body1" 
            sx={{ textDecoration: task.isDone ? 'line-through' : 'none', color: task.isDone ? 'text.secondary' : 'text.primary' }}
          >
            {task.title}
          </Typography>
        </Box>

        <Chip 
          label={task.priority.toUpperCase()} 
          color={getPriorityColor(task.priority) as any} 
          size="small" 
        />
      </CardContent>
    </Card>
  );
};