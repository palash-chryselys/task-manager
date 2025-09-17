import React from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { useTasks } from '../hooks/useTasks';
import { useNavigate } from 'react-router-dom';
import { Eye, Check, X, RotateCcw, Edit, Clock, CheckCircle } from 'lucide-react';

const TaskList = ({ showActions = true, limit = null, onEditTask = null }) => {
  const { tasks, toggleTaskStatus, deleteTask } = useTasks();
  const navigate = useNavigate();

  const displayTasks = limit ? tasks.slice(0, limit) : tasks;

  if (displayTasks.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No tasks found. Create your first task to get started!
      </div>
    );
  }

  const getStatusIcon = (status) => {
    return status === 'completed' ? (
      <CheckCircle className="h-4 w-4 text-green-600" />
    ) : (
      <Clock className="h-4 w-4 text-orange-500" />
    );
  };

  return (
    <div className="space-y-4">
      {displayTasks.map(task => (
        <Card key={task.id}>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">{task.title}</h3>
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
              {showActions && (
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate(`/tasks/${task.id}`)}
                    title="View Details"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  {onEditTask && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onEditTask(task)}
                      title="Edit Task"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant={task.status === 'completed' ? 'outline' : 'default'}
                    onClick={() => toggleTaskStatus(task.id)}
                    title={task.status === 'completed' ? 'Mark as Pending' : 'Mark as Completed'}
                  >
                    {task.status === 'completed' ? (
                      <RotateCcw className="h-4 w-4" />
                    ) : (
                      <Check className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteTask(task.id)}
                    title="Delete Task"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{task.description}</p>
            <p className="text-xs text-muted-foreground mt-2">
              Created: {new Date(task.createdAt).toLocaleDateString()}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default TaskList;
