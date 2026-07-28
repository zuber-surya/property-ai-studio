import React, { useState } from 'react';
import { Lead, Property } from '../types';
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  Send,
  Plus,
  Calendar,
  Clock,
  CheckCircle2,
  FileText,
  User,
  ChevronRight,
  MessageSquare,
  BarChart3
} from 'lucide-react';

interface AdminLeadDetailViewProps {
  leadId?: string;
  onBack: () => void;
  onSelectProperty?: (propertyId: string) => void;
}

export const AdminLeadDetailView: React.FC<AdminLeadDetailViewProps> = ({
  leadId,
  onBack,
  onSelectProperty,
}) => {
  const [pipelineStage, setPipelineStage] = useState<Lead['status']>('Qualified');
  const [newNote, setNewNote] = useState('');
  const [notesList, setNotesList] = useState([
    {
      id: 'n1',
      author: 'Alex Rivera',
      role: 'Admin',
      time: 'Oct 24, 02:30 PM',
      text: 'Sarah is looking for a modern penthouse with at least 3 bedrooms. Budget is flexible for the right view. Mentioned interest in the Lumina complex specifically.',
    },
    {
      id: 'n2',
      author: 'Outbound Call',
      role: 'System',
      time: 'Oct 24, 11:45 AM',
      text: 'Initial qualification call completed successfully. Client expressed high urgency for San Francisco Bay views.',
    },
  ]);

  const [reminders, setReminders] = useState([
    {
      id: 'r1',
      title: 'Schedule Site Visit',
      dueDate: 'Due Oct 28',
      completed: false,
      priority: 'high',
    },
    {
      id: 'r2',
      title: 'Send pricing brochure',
      dueDate: 'Completed Oct 24',
      completed: true,
      priority: 'normal',
    },
  ]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setNotesList([
      {
        id: `n-${Date.now()}`,
        author: 'Alex Rivera',
        role: 'Admin',
        time: 'Just now',
        text: newNote,
      },
      ...notesList,
    ]);
    setNewNote('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Navigation */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-stone-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Client Pipeline</span>
      </button>

      {/* Detail Header Card */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl font-black text-stone-900">Sarah Jenkins</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
              {pipelineStage}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[11px] font-bold border border-purple-200 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-600" />
              Source: AI Chatbot
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 font-medium">
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-stone-400" /> +1 (555) 234-5678
            </span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-stone-400" /> sarah.j@example.com
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-stone-400" /> San Francisco, CA
            </span>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <div>
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">
              Pipeline Stage
            </span>
            <select
              value={pipelineStage}
              onChange={(e) => setPipelineStage(e.target.value as any)}
              className="text-xs font-bold bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-stone-900"
            >
              <option value="New">New</option>
              <option value="Qualified">Qualified</option>
              <option value="Showing">Showing</option>
              <option value="Offer">Offer</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <a
            href="mailto:sarah.j@example.com"
            className="flex items-center gap-1.5 px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors shrink-0"
          >
            <Mail className="w-4 h-4" />
            <span>Send Email</span>
          </a>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Column (8 cols): Notes, Reminders, History */}
        <div className="md:col-span-8 space-y-6">
          
          {/* Notes & Call Logs */}
          <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-5">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
              Notes & Call Logs
            </h3>

            {/* Post Note Input */}
            <form onSubmit={handleAddNote} className="space-y-3">
              <textarea
                rows={3}
                placeholder="Add a new client observation or phone call note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                className="w-full p-3 bg-stone-50 border border-stone-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-stone-900 font-medium"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!newNote.trim()}
                  className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors disabled:opacity-40"
                >
                  Post Note
                </button>
              </div>
            </form>

            {/* Timeline Notes */}
            <div className="space-y-3 border-t border-stone-100 pt-4">
              {notesList.map((note) => (
                <div
                  key={note.id}
                  className="p-4 bg-stone-50 rounded-2xl border border-stone-100 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between font-bold text-stone-900">
                    <span className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-indigo-600" />
                      {note.author}
                      <span className="text-[10px] bg-stone-200 text-stone-700 px-1.5 py-0.2 rounded font-semibold">
                        {note.role}
                      </span>
                    </span>
                    <span className="text-[10px] text-stone-400 font-normal">{note.time}</span>
                  </div>
                  <p className="text-stone-700 leading-relaxed font-normal">{note.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Follow-up Reminders */}
          <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                Follow-up Reminders
              </h3>
              <button
                onClick={() => {
                  setReminders([
                    ...reminders,
                    {
                      id: `r-${Date.now()}`,
                      title: 'Follow-up regarding financial pre-approval',
                      dueDate: 'Due Oct 30',
                      completed: false,
                      priority: 'normal',
                    },
                  ]);
                }}
                className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Reminder</span>
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              {reminders.map((r) => (
                <div
                  key={r.id}
                  className={`p-3 rounded-2xl border flex items-center justify-between ${
                    r.priority === 'high'
                      ? 'bg-rose-50/60 border-rose-200'
                      : 'bg-stone-50 border-stone-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        setReminders(
                          reminders.map((item) =>
                            item.id === r.id ? { ...item, completed: !item.completed } : item
                          )
                        )
                      }
                      className="p-1 text-stone-600"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 ${
                          r.completed ? 'text-emerald-600 fill-emerald-100' : 'text-stone-300'
                        }`}
                      />
                    </button>

                    <div>
                      <p
                        className={`font-bold ${
                          r.completed ? 'line-through text-stone-400' : 'text-stone-900'
                        }`}
                      >
                        {r.title}
                      </p>
                      <p className="text-[10px] text-stone-500 font-medium">{r.dueDate}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Sidebar Column (4 cols): AI Match & Requirements */}
        <div className="md:col-span-4 space-y-6">
          
          {/* AI Match Card */}
          <div className="bg-gradient-to-br from-indigo-900 via-stone-900 to-indigo-950 text-white rounded-3xl p-5 shadow-xl border border-indigo-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1 text-[10px]">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                AI Property Match
              </span>
              <span className="bg-amber-500 text-stone-950 font-black px-2.5 py-0.5 rounded-full text-[10px]">
                98% Match
              </span>
            </div>

            <div className="flex gap-3">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=300&q=80"
                alt="Lumina Sky Penthouse"
                className="w-16 h-16 rounded-xl object-cover ring-1 ring-white/20 shrink-0"
              />
              <div>
                <h4 className="font-bold text-xs text-white">Lumina Sky Penthouse</h4>
                <p className="text-amber-300 font-extrabold text-sm">$4,250,000</p>
                <p className="text-[10px] text-stone-300 mt-0.5">San Francisco • 3 BD • High Floor</p>
              </div>
            </div>

            <button
              onClick={() => alert('Opening AI Match breakdown report')}
              className="w-full py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs rounded-xl transition-all"
            >
              View Full Match Analysis
            </button>
          </div>

          {/* Requirement Profile */}
          <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs space-y-3 text-xs">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
              Requirement Profile
            </h3>

            <div className="space-y-2 divide-y divide-stone-100">
              <div className="flex justify-between py-1.5">
                <span className="text-stone-500 font-medium">Budget</span>
                <span className="font-bold text-stone-900">$4M - $5M</span>
              </div>

              <div className="flex justify-between py-1.5">
                <span className="text-stone-500 font-medium">Target City</span>
                <span className="font-bold text-stone-900">San Francisco</span>
              </div>

              <div className="flex justify-between py-1.5">
                <span className="text-stone-500 font-medium">Property Type</span>
                <span className="font-bold text-stone-900">Residential</span>
              </div>

              <div className="flex justify-between py-1.5">
                <span className="text-stone-500 font-medium">Bedrooms</span>
                <span className="font-bold text-stone-900">3+ Bedrooms</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-1">
              <span className="px-2 py-1 bg-stone-100 text-stone-700 font-semibold text-[10px] rounded-lg">
                Modern Design
              </span>
              <span className="px-2 py-1 bg-stone-100 text-stone-700 font-semibold text-[10px] rounded-lg">
                High Floor
              </span>
              <span className="px-2 py-1 bg-stone-100 text-stone-700 font-semibold text-[10px] rounded-lg">
                Bay View Preferred
              </span>
            </div>
          </div>

          {/* Engagement Tools */}
          <div className="space-y-2 text-xs">
            <button
              onClick={() => alert('Opening linked chat transcript')}
              className="w-full flex items-center justify-between p-3 bg-white rounded-2xl border border-stone-200 shadow-2xs hover:bg-stone-50 transition-all font-bold text-stone-800"
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-indigo-600" />
                Linked Chat Transcript
              </span>
              <ChevronRight className="w-4 h-4 text-stone-400" />
            </button>

            <button
              onClick={() => alert('Opening engagement metrics')}
              className="w-full flex items-center justify-between p-3 bg-white rounded-2xl border border-stone-200 shadow-2xs hover:bg-stone-50 transition-all font-bold text-stone-800"
            >
              <span className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-purple-600" />
                Engagement Insights
              </span>
              <ChevronRight className="w-4 h-4 text-stone-400" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
