import { useState, useCallback } from 'react';
import {
  getLeads as fetchLeadsApi,
  createLead as createLeadApi,
  updateLead as updateLeadApi,
  deleteLead as deleteLeadApi,
} from '../services/api';

export function useLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    limit: 10,
  });
  const [filters, setFilters] = useState({
    search: '',
    status: 'All',
    sort: '-createdAt',
  });

  const fetchLeads = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const mergedParams = {
        page: params.page || pagination.page,
        limit: params.limit || pagination.limit,
        search: params.search !== undefined ? params.search : filters.search,
        status: params.status !== undefined ? params.status : filters.status,
        sort: params.sort !== undefined ? params.sort : filters.sort,
      };

      const data = await fetchLeadsApi(mergedParams);

      setLeads(data.leads || data.data || []);
      setPagination({
        page: data.page || data.currentPage || 1,
        totalPages: data.totalPages || data.pages || 1,
        total: data.total || data.totalLeads || 0,
        limit: mergedParams.limit,
      });

      if (params.search !== undefined) {
        setFilters(prev => ({ ...prev, search: params.search }));
      }
      if (params.status !== undefined) {
        setFilters(prev => ({ ...prev, status: params.status }));
      }
      if (params.sort !== undefined) {
        setFilters(prev => ({ ...prev, sort: params.sort }));
      }

      return data;
    } catch (error) {
      console.error('Failed to fetch leads:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.limit, filters]);

  const createLead = useCallback(async (leadData) => {
    const data = await createLeadApi(leadData);
    await fetchLeads({ page: 1 });
    return data;
  }, [fetchLeads]);

  const updateLead = useCallback(async (id, leadData) => {
    const data = await updateLeadApi(id, leadData);
    await fetchLeads();
    return data;
  }, [fetchLeads]);

  const deleteLead = useCallback(async (id) => {
    const data = await deleteLeadApi(id);
    await fetchLeads();
    return data;
  }, [fetchLeads]);

  return {
    leads,
    loading,
    pagination,
    filters,
    setFilters,
    fetchLeads,
    createLead,
    updateLead,
    deleteLead,
  };
}
