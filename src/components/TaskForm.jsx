import React, { useReducer, useRef, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Label } from './ui/label';
import { useTasks } from '../hooks/useTasks';
import { Save, Plus } from 'lucide-react';

const formReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'RESET_FORM':
      return { title: '', description: '', status: 'pending' };
    case 'SET_FORM':
      return action.payload;
    default:
      return state;
  }
};

const TaskForm = ({ isOpen, onClose, editTask = null }) => {
  const { addTask, updateTask } = useTasks();
  const titleRef = useRef();
  
  const [formState, formDispatch] = useReducer(formReducer, {
    title: '',
    description: '',
    status: 'pending'
  });

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && titleRef.current) {
      setTimeout(() => titleRef.current.focus(), 100);
    }
  }, [isOpen]);

  // Set form data when editing or reset when adding new
  useEffect(() => {
    if (editTask && isOpen) {
      formDispatch({ 
        type: 'SET_FORM', 
        payload: {
          title: editTask.title || '',
          description: editTask.description || '',
          status: editTask.status || 'pending'
        }
      });
    } else if (!editTask && isOpen) {
      formDispatch({ type: 'RESET_FORM' });
    }
  }, [editTask, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formState.title.trim()) {
      if (editTask) {
        updateTask({ ...editTask, ...formState });
      } else {
        addTask(formState);
      }
      formDispatch({ type: 'RESET_FORM' });
      onClose();
    }
  };

  const handleCancel = () => {
    formDispatch({ type: 'RESET_FORM' });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleCancel}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            {editTask ? <Save className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
            <span>{editTask ? 'Edit Task' : 'Add New Task'}</span>
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Task Title</Label>
            <Input
              id="title"
              ref={titleRef}
              placeholder="Enter task title"
              value={formState.title}
              onChange={(e) => formDispatch({ type: 'SET_FIELD', field: 'title', value: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Enter task description"
              value={formState.description}
              onChange={(e) => formDispatch({ type: 'SET_FIELD', field: 'description', value: e.target.value })}
              rows={3}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formState.status}
              onValueChange={(value) => formDispatch({ type: 'SET_FIELD', field: 'status', value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                    <span>Pending</span>
                  </div>
                </SelectItem>
                <SelectItem value="completed">
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    <span>Completed</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </form>
        
        <DialogFooter>
          <Button variant="outline" onClick={handleCancel} type="button">
            Cancel
          </Button>
          <Button onClick={handleSubmit} type="submit">
            {editTask ? (
              <>
                <Save className="h-4 w-4 mr-2" />
                Update Task
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 mr-2" />
                Add Task
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TaskForm;
