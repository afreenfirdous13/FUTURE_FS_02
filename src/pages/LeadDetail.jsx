import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getLead, updateLead, deleteLead } from '../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { 
  HiOutlineArrowLeft, HiOutlineMail, HiOutlinePhone, 
  HiOutlineOfficeBuilding, HiOutlineGlobeAlt, HiOutlineCalendar,
  HiOutlinePencil, HiOutlineTrash, HiOutlineCheck
} from 'react-icons/hi';
import StatusBadge from '../components/StatusBadge';
import NoteSection from '../components/NoteSection';
import Spinner from '../components/Spinner';

const STATUS_OPTIONS = [
  'New', 'Contacted', 'Qualified', 'Proposal Sent', 'Converted', 'Lost'
];

export default function LeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    fetchLead();
  }, [id]);

  const fetchLead = async () => {
    try {
      const response = await getLead(id);
      setLead(response.data);
      setEditForm(response.data);
    } catch (error) {
      toast.error('Failed to load lead details');
      navigate('/leads');
    } finally {
      setLoading(false);
    }
  };

  const handleEditToggle = () => {
    if (isEditing) {
      // Cancel edit, reset form
      setEditForm(lead);
    }
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setIsUpdating(true);
    try {
      const response = await updateLead(id, editForm);
      setLead(response.data);
      setIsEditing(false);
      toast.success('Lead updated successfully');
    } catch (error) {
      toast.error('Failed to update lead');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    try {
      const response = await updateLead(id, { status: newStatus });
      setLead(response.data);
      setEditForm({ ...editForm, status: newStatus });
      toast.success('Status updated');
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this lead? All associated notes will also be deleted.')) {
      try {
        await deleteLead(id);
        toast.success('Lead deleted successfully');
        navigate('/leads');
      } catch (error) {
        toast.error('Failed to delete lead');
      }
    }
  };

  if (loading) return <Spinner />;
  if (!lead) return null;

  // Get initials for avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fadeIn">
      {/* Top Nav */}
      <div className="flex items-center justify-between mb-2">
        <Link 
          to="/leads" 
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
        >
          <HiOutlineArrowLeft className="w-4 h-4" /> Back to Leads
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={handleDelete}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-400 bg-red-400/10 hover:bg-red-400/20 rounded-lg transition-colors border border-red-500/20"
          >
            <HiOutlineTrash className="w-4 h-4" /> Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Lead Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-700/50 bg-slate-800/60 shadow-xl relative overflow-hidden">
            {/* Header Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400"></div>
            
            <div className="flex justify-between items-start mb-6 pt-2">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 p-[2px] shadow-lg shadow-indigo-500/30">
                  <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center text-xl font-bold text-white">
                    {getInitials(lead.fullName)}
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">{lead.fullName}</h2>
                  <p className="text-sm text-slate-400">{lead.company || 'No Company'}</p>
                </div>
              </div>
              <button 
                onClick={handleEditToggle}
                className={`p-2 rounded-lg transition-colors ${
                  isEditing ? 'bg-slate-700 text-white' : 'text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {isEditing ? <HiOutlineXCircle className="w-5 h-5" /> : <HiOutlinePencil className="w-5 h-5" />}
              </button>
            </div>

            <div className="mb-6 pb-6 border-b border-slate-700/50">
              <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                Current Status
              </label>
              <select
                value={lead.status}
                onChange={handleStatusChange}
                className="w-full bg-slate-700 border border-slate-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none font-medium appearance-none transition-colors"
                style={{ 
                  backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 0.75rem center',
                  backgroundSize: '1em'
                }}
              >
                {STATUS_OPTIONS.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              {/* Contact Info Items */}
              <div className="flex gap-3">
                <div className="mt-0.5"><HiOutlineMail className="w-5 h-5 text-indigo-400" /></div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-500">Email Address</p>
                  {isEditing ? (
                    <input type="email" name="email" value={editForm.email} onChange={handleInputChange} className="mt-1 w-full bg-slate-700 border border-slate-600 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-indigo-500" />
                  ) : (
                    <a href={`mailto:${lead.email}`} className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors break-all">{lead.email}</a>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <div className="mt-0.5"><HiOutlinePhone className="w-5 h-5 text-indigo-400" /></div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-500">Phone Number</p>
                  {isEditing ? (
                    <input type="text" name="phone" value={editForm.phone || ''} onChange={handleInputChange} className="mt-1 w-full bg-slate-700 border border-slate-600 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-indigo-500" />
                  ) : (
                    <p className="text-sm font-medium text-slate-300">{lead.phone || '—'}</p>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <div className="mt-0.5"><HiOutlineOfficeBuilding className="w-5 h-5 text-indigo-400" /></div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-500">Company</p>
                  {isEditing ? (
                    <input type="text" name="company" value={editForm.company || ''} onChange={handleInputChange} className="mt-1 w-full bg-slate-700 border border-slate-600 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-indigo-500" />
                  ) : (
                    <p className="text-sm font-medium text-slate-300">{lead.company || '—'}</p>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="flex gap-3">
                  <div className="mt-0.5"><HiOutlineGlobeAlt className="w-5 h-5 text-indigo-400" /></div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-slate-500">Source</p>
                    <select name="source" value={editForm.source} onChange={handleInputChange} className="mt-1 w-full bg-slate-700 border border-slate-600 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-indigo-500">
                      <option value="Website">Website</option>
                      <option value="Referral">Referral</option>
                      <option value="Social Media">Social Media</option>
                      <option value="Advertisement">Advertisement</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {isEditing && (
              <div className="mt-6 pt-4 border-t border-slate-700/50 flex justify-end gap-2">
                <button onClick={handleEditToggle} className="px-3 py-1.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                  Cancel
                </button>
                <button 
                  onClick={handleSave} 
                  disabled={isUpdating}
                  className="flex items-center gap-1.5 px-4 py-1.5 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-indigo-500/20 disabled:opacity-70"
                >
                  <HiOutlineCheck className="w-4 h-4" /> Save
                </button>
              </div>
            )}
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-700/50 bg-slate-800/40">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Lead Details</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
                  <HiOutlineGlobeAlt className="w-3.5 h-3.5" /> Source
                </p>
                <span className="inline-flex items-center rounded bg-slate-700 px-2 py-0.5 text-xs font-medium text-slate-300 border border-slate-600">
                  {lead.source}
                </span>
              </div>
              
              <div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
                  <HiOutlineCalendar className="w-3.5 h-3.5" /> Created Date
                </p>
                <p className="text-sm text-slate-300">
                  {format(new Date(lead.createdAt), 'MMMM d, yyyy h:mm a')}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
                  <HiOutlineCalendar className="w-3.5 h-3.5" /> Last Updated
                </p>
                <p className="text-sm text-slate-300">
                  {format(new Date(lead.updatedAt), 'MMMM d, yyyy h:mm a')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Notes and Message */}
        <div className="lg:col-span-2 space-y-6">
          {/* Initial Message Card */}
          <div className="glass-card rounded-2xl p-6 border border-slate-700/50 bg-slate-800/60 shadow-xl relative overflow-hidden">
             <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500"></div>
             <h3 className="text-lg font-semibold text-white mb-4">Initial Message / Inquiry</h3>
             
             {isEditing ? (
               <textarea 
                 name="message" 
                 value={editForm.message || ''} 
                 onChange={handleInputChange} 
                 rows="4" 
                 className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 resize-none" 
               />
             ) : (
               <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                 {lead.message ? (
                   <p className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">{lead.message}</p>
                 ) : (
                   <p className="text-sm text-slate-500 italic">No message provided.</p>
                 )}
               </div>
             )}
          </div>

          {/* Notes Section Component */}
          <NoteSection leadId={id} />
        </div>
      </div>
    </div>
  );
}
