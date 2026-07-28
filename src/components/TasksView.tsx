import React, { useState } from 'react';
import { CRMTask } from '../types';
import { CheckSquare, Plus, Calendar, Clock, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

interface TasksViewProps {
  tasks: CRMTask[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (task: Omit<CRMTask, 'id' | 'completed'>) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({ tasks, onToggleTask, onAddTask }) => {
  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('');
  const [priority, setPriority] = useState<CRMTask['priority']>('High');
  const [type, setType] = useState<CRMTask['type']>('Showing');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && clientName.trim()) {
      onAddTask({
        title,
        clientName,
        dueDate: 'Today, 6:00 PM',
        priority,
        type,
      });
      setTitle('');
      setClientName('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            Agent Workflow Task Scheduler
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight">Active Client Follow-ups</h2>
        </div>

        <div className="text-right text-xs text-stone-400">
          <span className="font-bold text-white">{tasks.filter((t) => !t.completed).length}</span> Pending Tasks
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Task List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
              Today & Upcoming Tasks
            </h3>

            <div className="space-y-2">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => onToggleTask(task.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                    task.completed
                      ? 'bg-stone-50 border-stone-200 opacity-60'
                      : 'bg-white border-stone-200 hover:border-stone-400 shadow-2xs'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => {}}
                    className="mt-1 rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                  />

                  <div className="flex-grow">
                    <div className="flex items-center justify-between gap-2">
                      <h4
                        className={`text-xs font-bold ${
                          task.completed ? 'line-through text-stone-400' : 'text-stone-900'
                        }`}
                      >
                        {task.title}
                      </h4>

                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          task.priority === 'High'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : task.priority === 'Medium'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {task.priority} Priority
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mt-1.5 text-[11px] text-stone-500 font-medium">
                      <span>👤 {task.clientName}</span>
                      {task.propertyTitle && <span>🏠 {task.propertyTitle}</span>}
                      <span className="flex items-center gap-1 text-stone-400">
                        <Clock className="w-3 h-3" />
                        {task.dueDate}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Add Task Form */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4 h-fit">
          <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider flex items-center gap-2">
            <Plus className="w-4 h-4 text-stone-700" />
            <span>Create New Task</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Task Title</label>
              <input
                type="text"
                placeholder="e.g. Call client regarding loan approval"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Client Name</label>
              <input
                type="text"
                placeholder="e.g. David Miller"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                required
                className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-2.5 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Task Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-2.5 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none"
                >
                  <option value="Showing">Showing</option>
                  <option value="Call">Call</option>
                  <option value="Email">Email</option>
                  <option value="FollowUp">Follow Up</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs py-3 rounded-xl transition-colors shadow-xs"
            >
              Add Task to Schedule
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
