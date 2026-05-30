const Lead = require('../models/Lead');
const Note = require('../models/Note');
const { Parser } = require('json2csv');

// @desc    Get all leads with pagination, search, filter, sort
// @route   GET /api/leads
// @access  Private
const getLeads = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;
    const sort = req.query.sort || '-createdAt';

    // Build filter query
    const filter = {};

    // Status filter
    if (req.query.status) {
      filter.status = req.query.status;
    }

    // Search filter (regex on fullName, email, phone, company)
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search, 'i');
      filter.$or = [
        { fullName: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
        { company: searchRegex }
      ];
    }

    const total = await Lead.countDocuments(filter);
    const leads = await Lead.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      data: leads,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single lead by ID
// @route   GET /api/leads/:id
// @access  Private
const getLead = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }

    res.json({
      success: true,
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new lead (protected)
// @route   POST /api/leads
// @access  Private
const createLead = async (req, res, next) => {
  try {
    const lead = await Lead.create(req.body);

    res.status(201).json({
      success: true,
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new lead from public contact form
// @route   POST /api/leads/public
// @access  Public
const createPublicLead = async (req, res, next) => {
  try {
    // Only allow specific fields from the public form
    const { fullName, email, phone, company, message, source } = req.body;

    const lead = await Lead.create({
      fullName,
      email,
      phone,
      company,
      message,
      source
    });

    res.status(201).json({
      success: true,
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a lead
// @route   PUT /api/leads/:id
// @access  Private
const updateLead = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }

    res.json({
      success: true,
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a lead and associated notes
// @route   DELETE /api/leads/:id
// @access  Private
const deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }

    // Delete associated notes
    await Note.deleteMany({ leadId: req.params.id });

    // Delete the lead
    await Lead.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Lead and associated notes deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get lead statistics
// @route   GET /api/leads/stats
// @access  Private
const getLeadStats = async (req, res, next) => {
  try {
    const totalLeads = await Lead.countDocuments();

    // Status counts
    const statusAgg = await Lead.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const statusCounts = {};
    const allStatuses = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Converted', 'Lost'];
    allStatuses.forEach((s) => {
      statusCounts[s] = 0;
    });
    statusAgg.forEach((item) => {
      statusCounts[item._id] = item.count;
    });

    // Conversion rate
    const convertedCount = statusCounts['Converted'] || 0;
    const conversionRate = totalLeads > 0
      ? parseFloat(((convertedCount / totalLeads) * 100).toFixed(2))
      : 0;

    // Leads this month
    const now = new Date();
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);

    const leadsThisMonth = await Lead.countDocuments({
      createdAt: { $gte: startOfThisMonth }
    });

    const leadsLastMonth = await Lead.countDocuments({
      createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth }
    });

    // Monthly growth percentage
    const monthlyGrowth = leadsLastMonth > 0
      ? parseFloat((((leadsThisMonth - leadsLastMonth) / leadsLastMonth) * 100).toFixed(2))
      : leadsThisMonth > 0
        ? 100
        : 0;

    // Recent leads (last 5)
    const recentLeads = await Lead.find()
      .sort({ createdAt: -1 })
      .limit(5);

    // Leads by source
    const leadsBySource = await Lead.aggregate([
      { $group: { _id: '$source', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Leads by month (last 6 months)
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    const leadsByMonth = await Lead.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      success: true,
      data: {
        totalLeads,
        statusCounts,
        conversionRate,
        leadsThisMonth,
        leadsLastMonth,
        monthlyGrowth,
        recentLeads,
        leadsBySource,
        leadsByMonth
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Export leads as CSV
// @route   GET /api/leads/export
// @access  Private
const exportLeads = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const leads = await Lead.find(filter).sort({ createdAt: -1 }).lean();

    const fields = [
      { label: 'Full Name', value: 'fullName' },
      { label: 'Email', value: 'email' },
      { label: 'Phone', value: 'phone' },
      { label: 'Company', value: 'company' },
      { label: 'Message', value: 'message' },
      { label: 'Source', value: 'source' },
      { label: 'Status', value: 'status' },
      { label: 'Created At', value: 'createdAt' },
      { label: 'Updated At', value: 'updatedAt' }
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(leads);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=leads_export.csv');
    res.send(csv);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLeads,
  getLead,
  createLead,
  createPublicLead,
  updateLead,
  deleteLead,
  getLeadStats,
  exportLeads
};
