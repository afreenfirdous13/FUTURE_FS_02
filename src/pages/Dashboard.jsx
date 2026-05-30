import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineUsers, HiOutlineTrendingUp, HiOutlineCheckCircle, HiOutlineXCircle } from 'react-icons/hi';
import StatCard from '../components/StatCard';
import { StatusPieChart, LeadsLineChart, SourceBarChart } from '../components/Charts';
import StatusBadge from '../components/StatusBadge';
import Spinner from '../components/Spinner';
import { getLeadStats } from '../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getLeadStats();
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load dashboard statistics');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Spinner />;
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl text-slate-400">No data available</h3>
      </div>
    );
  }

  // Parse status counts into an object for easier lookup
  const statusCounts = Array.isArray(stats.statusCounts)
  ? stats.statusCounts.reduce((acc, curr) => {
      acc[curr._id] = curr.count;
      return acc;
    }, {})
  : {};
  const getStatusCount = (status) => statusCounts[status] || 0;
  console.log("stats=",stats);
  console.log("statusCounts =", JSON.stringify(statusCounts));
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-sm text-slate-400 mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <span className="inline-flex items-center rounded-lg bg-slate-800 px-3 py-1 text-sm font-medium text-slate-300 border border-slate-700 shadow-sm">
            {format(new Date(), 'EEEE, MMMM do, yyyy')}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Leads"
          value={stats.totalLeads}
          icon={HiOutlineUsers}
          color="indigo"
          trend={stats.monthlyGrowth > 0 ? 'up' : 'down'}
          trendLabel={`${Math.abs(stats.monthlyGrowth).toFixed(1)}% vs last month`}
        />
        <StatCard
          title="New Leads"
          value={getStatusCount('New')}
          icon={HiOutlineTrendingUp}
          color="blue"
        />
        <StatCard
          title="Converted"
          value={getStatusCount('Converted')}
          icon={HiOutlineCheckCircle}
          color="emerald"
          trend="up"
          trendLabel={`${stats.conversionRate.toFixed(1)}% conversion rate`}
        />
        <StatCard
          title="Lost Leads"
          value={getStatusCount('Lost')}
          icon={HiOutlineXCircle}
          color="red"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart - Span 2 */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-5 border border-slate-700/50 bg-slate-800/40">
          <h3 className="text-lg font-semibold text-white mb-4">Leads Over Time (Last 6 Months)</h3>
          <LeadsLineChart data={stats.leadsByMonth} />
        </div>

        {/* Pie Chart - Span 1 */}
        <div className="glass-card rounded-2xl p-5 border border-slate-700/50 bg-slate-800/40">
          <h3 className="text-lg font-semibold text-white mb-4">Lead Status Distribution</h3>
          <StatusPieChart data={stats.statusCounts} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Leads - Span 2 */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-5 border border-slate-700/50 bg-slate-800/40">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Recent Leads</h3>
            <Link to="/leads" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
              View All →
            </Link>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700">
              <thead>
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Name</th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {stats.recentLeads && stats.recentLeads.length > 0 ? (
                  stats.recentLeads.map((lead) => (
                    <tr key={lead._id} className="hover:bg-slate-700/30 transition-colors group">
                      <td className="px-3 py-4 whitespace-nowrap">
                        <Link to={`/leads/${lead._id}`} className="block">
                          <div className="text-sm font-medium text-white group-hover:text-indigo-400 transition-colors">
                            {lead.fullName}
                          </div>
                          <div className="text-xs text-slate-400">{lead.company || lead.email}</div>
                        </Link>
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap">
                        <StatusBadge status={lead.status} />
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-slate-400">
                        {format(new Date(lead.createdAt), 'MMM d, yyyy')}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="px-3 py-6 text-center text-sm text-slate-400">
                      No recent leads found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Source Bar Chart - Span 1 */}
        <div className="glass-card rounded-2xl p-5 border border-slate-700/50 bg-slate-800/40">
          <h3 className="text-lg font-semibold text-white mb-4">Leads by Source</h3>
          <SourceBarChart data={stats.leadsBySource} />
        </div>
      </div>
    </div>
  );
}
