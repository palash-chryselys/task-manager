import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import { Plus } from 'lucide-react';

const Tasks = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);

  const handleEditTask = (task) => {
    setEditTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditTask(null);
  };

  const handleAddTask = () => {
    setEditTask(null);
    setIsModalOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">All Tasks</h1>
        <Button onClick={handleAddTask}>
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </div>
      
      <TaskList onEditTask={handleEditTask} />
      
      <TaskForm 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
        editTask={editTask}
      />
    </div>
  );
};

export default Tasks;
