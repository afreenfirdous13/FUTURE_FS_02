import React, { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { getNotes, addNote } from '../services/api';
import toast from 'react-hot-toast';
import Spinner from './Spinner';

export default function NoteSection({ leadId }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, [leadId]);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const response = await getNotes(leadId);
      setNotes(response.data);
    } catch (error) {
      toast.error('Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    setSubmitting(true);
    try {
      const response = await addNote(leadId, content);
      setNotes([response.data, ...notes]);
      setContent('');
      toast.success('Note added successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add note');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-32 items-center justify-center bg-slate-800/50 rounded-2xl border border-slate-700/50">
        <Spinner variant="inline" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Add Note Form */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4 shadow-lg">
        <h4 className="text-sm font-medium text-slate-300 mb-3">Add Follow-up Note</h4>
        <form onSubmit={handleSubmit}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Type your note here..."
            rows="3"
            className="w-full rounded-xl bg-slate-700/50 border border-slate-600 px-4 py-3 text-sm text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
            maxLength={1000}
          ></textarea>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              {content.length}/1000 characters
            </span>
            <button
              type="submit"
              disabled={submitting || !content.trim()}
              className="rounded-lg bg-indigo-500 px-5 py-2 text-xs font-semibold text-white transition-all hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-indigo-500/20"
            >
              {submitting ? 'Adding...' : 'Add Note'}
            </button>
          </div>
        </form>
      </div>

      {/* Notes Timeline */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 shadow-lg relative">
        <h3 className="text-lg font-semibold text-white mb-6">Activity History</h3>
        
        {notes.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <svg className="mx-auto h-12 w-12 text-slate-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <p>No notes found for this lead.</p>
          </div>
        ) : (
          <div className="relative border-l border-slate-700 ml-3 space-y-6">
            {notes.map((note) => (
              <div key={note._id} className="relative pl-6">
                {/* Timeline dot */}
                <div className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full bg-indigo-500 ring-4 ring-slate-800"></div>
                
                <div className="bg-slate-700/30 rounded-xl p-4 border border-slate-700 hover:border-slate-600 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full">
                      {note.createdBy}
                    </span>
                    <span className="text-xs text-slate-400" title={new Date(note.createdAt).toLocaleString()}>
                      {formatDistanceToNow(new Date(note.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {note.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
