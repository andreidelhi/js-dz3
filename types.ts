export type PriorityType = 'low' | 'normal' | 'high';

export interface ITask {
  id: number;
  title: string;
  priority: PriorityType;
  isDone: boolean;
}