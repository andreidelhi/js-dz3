import React, { useState } from 'react';
import { Container, Typography, Box, Button, Stack } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { ITask, PriorityType } from './types';
import { TaskItem } from './TaskItem';
import { CreateTaskDialog } from './CreateTaskDialog';

export const App: React.FC = () => {
  // 1. Состояние для списка задач (по умолчанию пустое согласно ТЗ)
  const [tasks, setTasks] = useState<ITask[]>([]);
  
  // 2. Состояние для открытия модального окна
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Функция добавления новой задачи
  const handleAddTask = (title: string, priority: PriorityType) => {
    const newTask: ITask = {
      id: Date.now(), // Используем timestamp как уникальный числовой ID
      title,
      priority,
      isDone: false, // По спецификации сервера новые задачи всегда false
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  // Функция отметки выполнения задачи
  const handleToggleDone = (id: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          ВТендере: Задачи
        </Typography>
        
        {/* Кнопка открытия диалога создания задачи */}
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => setIsDialogOpen(true)}
        >
          Новая задача
        </Button>
      </Stack>

      <Typography variant="h6" gutterBottom color="text.secondary">
        Список задач ({tasks.length})
      </Typography>

      {/* Рендеринг списка задач или заглушки, если задач пока нет */}
      <Box>
        {tasks.length === 0 ? (
          <Typography variant="body1" sx={{ mt: 4, textAlign: 'center', color: 'gray', fontStyle: 'italic' }}>
            Список задач пуст. Нажмите «Новая задача», чтобы добавить первую.
          </Typography>
        ) : (
          tasks.map((task) => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggleDone={handleToggleDone} 
            />
          ))
        )}
      </Box>

      {/* Подключаем наш декомпозированный диалог */}
      <CreateTaskDialog 
        open={isDialogOpen} 
        onClose={() => setIsDialogOpen(false)} 
        onAddTask={handleAddTask}
      />
    </Container>
  );
};

export default App;