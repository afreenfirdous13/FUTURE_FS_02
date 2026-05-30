import React, { useState } from 'react';
import { useLeads } from '../hooks/useLeads';
import LeadTable from '../components/LeadTable';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import LeadModal from '../components/LeadModal';
import { exportLeads } from '../services/api';
import toast from 'react-hot-toast';
import { HiOutlineDocumentDownload, HiOutlinePlus } from 'react-icons/hi';

const STATUS_OPTIONS = [
  'All', 'New', 'Contacted', 'Qualified', 'Proposal Sent', 'Converted', 'Lost'
];

export default function Leads() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [exporting, setExporting] = useState(false);

  const {
    leads,
    loading,
    pagination,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    sortField,
    sortOrder,
    handleSort,
    handlePageChange,
    createLead,
    updateLead,
    deleteLead
  } = useLeads();

  const handleOpenAddModal = () => {
    setEditingLead(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (lead) => {
    setEditingLead(lead);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setTimeout(() => setEditingLead(null), 300); // Wait for transition
  };

  const handleSubmitLead = async (formData) => {
    try {
      if (editingLead) {
        await updateLead(editingLead._id, formData);
        toast.success('Lead updated successfully');
      } else {
        await createLead(formData);
        toast.success('Lead created successfully');
      }
      handleCloseModal();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDeleteLead = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead? This action cannot be undone.')) {
      try {
        await deleteLead(id);
        toast.success('Lead deleted successfully');
      } catch (error) {
        toast.error('Failed to delete lead');
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateLead(id, { status: newStatus });
      toast.success('Status updated');
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const response = await exportLeads(statusFilter === 'All' ? '' : statusFilter);
      
      // Create a blob from the CSV data
      const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      
      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `leads_export_${new Date().toISOString().slice(0, 10)}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Export successful');
    } catch (error) {
      toast.error('Failed to export leads');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            Leads Management
            <span className="bg-indigo-500/20 text-indigo-400 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-indigo-500/30">
              {pagination.total} Total
            </span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            View, search, and manage your client leads.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            disabled={exporting || leads.length === 0}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            <HiOutlineDocumentDownload className="w-4 h-4" />
            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>
          
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-lg hover:from-indigo-500 hover:to-indigo-400 transition-all shadow-md shadow-indigo-500/20"
          >
            <HiOutlinePlus className="w-4 h-4" />
            Add Lead
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="glass-card rounded-2xl p-4 border border-slate-700/50 bg-slate-800/60 backdrop-blur-xl flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:w-96">
          <SearchBar 
            value={search} 
            onChange={setSearch} 
            placeholder="Search by name, email, phone..." 
          />
        </div>
        
        <div className="w-full md:w-auto flex items-center gap-3">
          <label className="text-sm font-medium text-slate-400 whitespace-nowrap">
            Filter Status:
          </label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-700 border border-slate-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 outline-none transition-colors"
          >
            {STATUS_OPTIONS.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Leads Table */}
      <div className="glass-card rounded-2xl border border-slate-700/50 bg-slate-800/40 overflow-hidden shadow-xl">
        <LeadTable 
          leads={leads}
          loading={loading}
          onSort={handleSort}
          sortField={sortField}
          sortOrder={sortOrder}
          onStatusChange={handleStatusChange}
          onEdit={handleOpenEditModal}
          onDelete={handleDeleteLead}
        />
        
        {/* Pagination Footer */}
        {pagination.totalPages > 1 && (
          <div className="px-6 py-4 border-t border-slate-700/50 bg-slate-800/80">
            <Pagination 
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <LeadModal 
        isOpen={modalOpen}
        onClose={handleCloseModal}
        lead={editingLead}
        onSubmit={handleSubmitLead}
      />
    </div>
  );
}
