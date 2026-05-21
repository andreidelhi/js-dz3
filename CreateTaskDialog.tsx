import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, MenuItem, Stack } from '@mui/material';
import { PriorityType } from './types';

interface CreateTaskDialogProps {
  open: boolean;
  onClose: () => void;
  onAddTask: (title: string, priority: PriorityType) => void;
}

export const CreateTaskDialog: React.FC<CreateTaskDialogProps> = ({ open, onClose, onAddTask }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<PriorityType>('normal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAddTask(title, priority);
    setTitle(''); // Очищаем форму
    setPriority('normal');
    onClose(); // Закрываем диалог
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Создать новую задачу</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField
              label="Название задачи"
              variant="outlined"
              fullWidth
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <TextField
              select
              label="Приоритет"
              value={priority}
              onChange={(e) => setPriority(e.target.value as PriorityType)}
              fullWidth
            >
              <MenuItem value="low">Low (Низкий)</MenuItem>
              <MenuItem value="normal">Normal (Обычный)</MenuItem>
              <MenuItem value="high">High (Высокий)</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={onClose} color="inherit">Отмена</Button>
          <Button type="submit" variant="contained" color="primary">Создать</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};