import { useContext, useMemo, useCallback } from 'react';
import { TaskContext } from '../context/TaskContext';

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }

  const { tasks, dispatch } = context;

  // Memoized computed values
  const totalTasks = useMemo(() => tasks.length, [tasks]);
  const completedTasks = useMemo(
    () => tasks.filter(task => task.status === 'completed').length,
    [tasks]
  );

  // Optimized functions with useCallback
  const addTask = useCallback((task) => {
    const newTask = {
      ...task,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
  }, [dispatch]);

  const toggleTaskStatus = useCallback((taskId) => {
    dispatch({ type: 'TOGGLE_TASK_STATUS', payload: taskId });
  }, [dispatch]);

  const deleteTask = useCallback((taskId) => {
    dispatch({ type: 'DELETE_TASK', payload: taskId });
  }, [dispatch]);

  const updateTask = useCallback((task) => {
    dispatch({ type: 'UPDATE_TASK', payload: task });
  }, [dispatch]);

  const getTaskById = useCallback((id) => {
    return tasks.find(task => task.id === parseInt(id));
  }, [tasks]);

  return {
    tasks,
    totalTasks,
    completedTasks,
    addTask,
    toggleTaskStatus,
    deleteTask,
    updateTask,
    getTaskById
  };
};
