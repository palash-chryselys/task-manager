/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useReducer, useEffect } from 'react';

export const TaskContext = createContext();

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload };
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        )
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };
    case 'TOGGLE_TASK_STATUS':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' }
            : task
        )
      };
    default:
      return state;
  }
};

const initialState = {
  tasks: []
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // Simulate API fetch with useEffect
  useEffect(() => {
    const fetchTasks = () => {
      setTimeout(() => {
        const dummyTasks = [
          {
            id: 1,
            title: 'Complete React project',
            description: 'Build a task manager with hooks and routing',
            status: 'pending',
            createdAt: new Date().toISOString()
          },
          {
            id: 2,
            title: 'Review code',
            description: 'Code review for team project',
            status: 'completed',
            createdAt: new Date().toISOString()
          },
          {
            id: 3,
            title: 'Write documentation',
            description: 'Document API endpoints',
            status: 'pending',
            createdAt: new Date().toISOString()
          }
        ];
        dispatch({ type: 'SET_TASKS', payload: dummyTasks });
      }, 1000);
    };

    fetchTasks();
  }, []);

  const value = {
    tasks: state.tasks,
    dispatch
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
