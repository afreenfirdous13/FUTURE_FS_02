import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { HiOutlinePencil, HiOutlineTrash, HiOutlineChevronUp, HiOutlineChevronDown } from 'react-icons/hi';
import StatusBadge from './StatusBadge';

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'company', label: 'Company', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'source', label: 'Source', sortable: true },
  { key: 'createdAt', label: 'Date', sortable: true },
  { key: 'actions', label: 'Actions', sortable: false },
];

const sourceColors = {
  Website: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Referral: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  LinkedIn: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  Advertisement: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Cold Call': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  Other: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
};

function getInitials(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

const gradientAvatars = [
  'from-indigo-500 to-purple-500',
  'from-cyan-500 to-blue-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-pink-500 to-rose-500',
  'from-violet-500 to-indigo-500',
];

function getAvatarGradient(name) {
  if (!name) return gradientAvatars[0];
  const idx = name.charCodeAt(0) % gradientAvatars.length;
  return gradientAvatars[idx];
}

function SkeletonRows() {
  return Array.from({ length: 5 }).map((_, i) => (
    <tr key={i} className="border-b border-slate-700/30">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full skeleton" />
          <div className="h-4 w-28 skeleton" />
        </div>
      </td>
      <td className="px-6 py-4"><div className="h-4 w-36 skeleton" /></td>
      <td className="px-6 py-4"><div className="h-4 w-24 skeleton" /></td>
      <td className="px-6 py-4"><div className="h-6 w-20 rounded-full skeleton" /></td>
      <td className="px-6 py-4"><div className="h-6 w-16 rounded-full skeleton" /></td>
      <td className="px-6 py-4"><div className="h-4 w-24 skeleton" /></td>
      <td className="px-6 py-4"><div className="h-4 w-16 skeleton" /></td>
    </tr>
  ));
}

export default function LeadTable({ leads, onSort, sortField, sortOrder, onStatusChange, onDelete, loading }) {
  const navigate = useNavigate();

  const handleSort = (key) => {
    if (!onSort) return;
    onSort(key);
  };

  const handleRowClick = (lead, e) => {
    // Don't navigate if clicking actions
    if (e.target.closest('.action-btn')) return;
    navigate(`/leads/${lead._id || lead.id}`);
  };

  const formatDate = (dateStr) => {
    try {
      return format(new Date(dateStr), 'MMM dd, yyyy');
    } catch {
      return dateStr;
    }
  };

  if (!loading && (!leads || leads.length === 0)) {
    return (
      <div className="glass-card p-12 text-center">
        <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-slate-700/50 flex items-center justify-center">
          <svg className="w-10 h-10 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-300 mb-2">No leads found</h3>
        <p className="text-sm text-slate-500">Try adjusting your search or filter to find what you&apos;re looking for.</p>
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700/50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable && handleSort(col.key)}
                  className={`px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider ${
                    col.sortable ? 'cursor-pointer hover:text-slate-200 transition-colors select-none' : ''
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && sortField === col.key && (
                      <span className="text-indigo-400">
                        {sortOrder === 'asc' ? (
                          <HiOutlineChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <HiOutlineChevronDown className="w-3.5 h-3.5" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <SkeletonRows />
            ) : (
              leads.map((lead) => (
                <tr
                  key={lead._id || lead.id}
                  onClick={(e) => handleRowClick(lead, e)}
                  className="border-b border-slate-700/30 hover:bg-slate-700/30 transition-colors duration-200 cursor-pointer"
                >
                  {/* Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full bg-gradient-to-br ${getAvatarGradient(
                          lead.name
                        )} flex items-center justify-center text-white text-xs font-semibold flex-shrink-0`}
                      >
                        {getInitials(lead.name)}
                      </div>
                      <span className="font-medium text-slate-200 text-sm">{lead.name}</span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="px-6 py-4 text-sm text-slate-400">{lead.email}</td>

                  {/* Company */}
                  <td className="px-6 py-4 text-sm text-slate-300">{lead.company || '—'}</td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <StatusBadge status={lead.status} />
                  </td>

                  {/* Source */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        sourceColors[lead.source] || sourceColors.Other
                      }`}
                    >
                      {lead.source || 'Other'}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {formatDate(lead.createdAt)}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        className="action-btn p-2 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 transition-all duration-200"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/leads/${lead._id || lead.id}`);
                        }}
                        title="Edit lead"
                      >
                        <HiOutlinePencil className="w-4 h-4" />
                      </button>
                      <button
                        className="action-btn p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete && onDelete(lead._id || lead.id);
                        }}
                        title="Delete lead"
                      >
                        <HiOutlineTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
