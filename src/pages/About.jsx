import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const About = () => {
  const features = [
    'State Management with useState, useReducer, and Context API',
    'Performance optimization using useMemo and useCallback',
    'Side effects handling with useEffect for API simulation',
    'React Router v6 with nested routing and navigation',
    'ShadCN UI components with dark mode support',
    'Custom hooks for reusable logic',
    'Modern component composition patterns'
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">About Task Manager</h1>
      
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              This Task Manager application demonstrates modern React development practices 
              and serves as a comprehensive example of building scalable web applications 
              using the latest tools and patterns.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Features & Technologies</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tech Stack</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-3 border rounded-lg">
                <h4 className="font-semibold">Frontend</h4>
                <p className="text-sm text-muted-foreground">React with Vite</p>
              </div>
              <div className="p-3 border rounded-lg">
                <h4 className="font-semibold">Routing</h4>
                <p className="text-sm text-muted-foreground">React Router v6</p>
              </div>
              <div className="p-3 border rounded-lg">
                <h4 className="font-semibold">UI Library</h4>
                <p className="text-sm text-muted-foreground">ShadCN UI</p>
              </div>
              <div className="p-3 border rounded-lg">
                <h4 className="font-semibold">Styling</h4>
                <p className="text-sm text-muted-foreground">Tailwind CSS</p>
              </div>
              <div className="p-3 border rounded-lg">
                <h4 className="font-semibold">State</h4>
                <p className="text-sm text-muted-foreground">Context API</p>
              </div>
              <div className="p-3 border rounded-lg">
                <h4 className="font-semibold">Icons</h4>
                <p className="text-sm text-muted-foreground">Lucide React</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
