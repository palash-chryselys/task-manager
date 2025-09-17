import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { useTasks } from '../hooks/useTasks';
import TaskForm from '../components/TaskForm';
import { ArrowLeft, Check, RotateCcw, Trash2, Edit, Clock, CheckCircle } from 'lucide-react';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, toggleTaskStatus, deleteTask } = useTasks();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const task = getTaskById(id);

  if (!task) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Task Not Found</h1>
        <Button onClick={() => navigate('/tasks')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Tasks
        </Button>
      </div>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    navigate('/tasks');
  };

  const getStatusIcon = (status) => {
    return status === 'completed' ? (
      <CheckCircle className="h-5 w-5 text-green-600" />
    ) : (
      <Clock className="h-5 w-5 text-orange-500" />
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Button variant="outline" className="mb-6" onClick={() => navigate('/tasks')}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Tasks
      </Button>
      
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div className="space-y-3">
              <h1 className="text-2xl font-bold">{task.title}</h1>
              <div className="flex items-center space-x-2">
                {getStatusIcon(task.status)}
                <Badge
                  variant={task.status === 'completed' ? 'default' : 'secondary'}
                  className={task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}
                >
                  {task.status}
                </Badge>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditModalOpen(true)}
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground">
              {task.description || 'No description provided.'}
            </p>
          </div>
          
          <Separator />
          
          <div>
            <h3 className="font-semibold mb-2">Created</h3>
            <p className="text-muted-foreground">
              {new Date(task.createdAt).toLocaleDateString()} at {new Date(task.createdAt).toLocaleTimeString()}
            </p>
          </div>
          
          <Separator />
          
          <div className="flex space-x-3">
            <Button
              variant={task.status === 'completed' ? 'outline' : 'default'}
              onClick={() => toggleTaskStatus(task.id)}
            >
              {task.status === 'completed' ? (
                <>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Mark as Pending
                </>
              ) : (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Mark as Completed
                </>
              )}
            </Button>
            
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Task
            </Button>
          </div>
        </CardContent>
      </Card>

      <TaskForm
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        editTask={task}
      />
    </div>
  );
};

export default TaskDetail;
