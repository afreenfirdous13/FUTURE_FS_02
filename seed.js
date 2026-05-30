const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const Lead = require('./models/Lead');
const Note = require('./models/Note');

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await Admin.deleteMany({});
    await Lead.deleteMany({});
    await Note.deleteMany({});
    console.log('Cleared existing data.');

    // Create admin user
    const admin = await Admin.create({
      name: 'Admin',
      email: 'admin@crm.com',
      password: 'admin123'
    });
    console.log(`Admin created: ${admin.email}`);

    // Sample leads data
    const leadsData = [
      {
        fullName: 'John Smith',
        email: 'john.smith@techcorp.com',
        phone: '+1-555-0101',
        company: 'TechCorp Solutions',
        message: 'Interested in enterprise CRM package for 200+ users.',
        source: 'Website',
        status: 'New'
      },
      {
        fullName: 'Sarah Johnson',
        email: 'sarah.j@innovatelab.io',
        phone: '+1-555-0102',
        company: 'InnovateLab',
        message: 'Looking for integration with existing Salesforce setup.',
        source: 'Referral',
        status: 'Contacted'
      },
      {
        fullName: 'Michael Chen',
        email: 'mchen@globalfinance.com',
        phone: '+1-555-0103',
        company: 'Global Finance Inc.',
        message: 'Need a demo scheduled for our sales team of 50.',
        source: 'Social Media',
        status: 'Qualified'
      },
      {
        fullName: 'Emily Davis',
        email: 'emily.davis@startupx.co',
        phone: '+1-555-0104',
        company: 'StartupX',
        message: 'Small team of 10, looking for affordable CRM solution.',
        source: 'Advertisement',
        status: 'Proposal Sent'
      },
      {
        fullName: 'Robert Wilson',
        email: 'rwilson@megaenterprise.com',
        phone: '+1-555-0105',
        company: 'Mega Enterprise Ltd.',
        message: 'Signed the contract last week. Ready to onboard.',
        source: 'Referral',
        status: 'Converted'
      },
      {
        fullName: 'Lisa Anderson',
        email: 'lisa.a@cloudnine.tech',
        phone: '+1-555-0106',
        company: 'CloudNine Technologies',
        message: 'Was considering but went with a competitor.',
        source: 'Website',
        status: 'Lost'
      },
      {
        fullName: 'James Brown',
        email: 'jbrown@retailmax.com',
        phone: '+1-555-0107',
        company: 'RetailMax Corp.',
        message: 'Interested in point-of-sale CRM integration.',
        source: 'Website',
        status: 'New'
      },
      {
        fullName: 'Patricia Martinez',
        email: 'pmartinez@healthplus.org',
        phone: '+1-555-0108',
        company: 'HealthPlus Medical',
        message: 'Need HIPAA-compliant CRM for patient management.',
        source: 'Social Media',
        status: 'Contacted'
      },
      {
        fullName: 'David Lee',
        email: 'dlee@constructpro.com',
        phone: '+1-555-0109',
        company: 'ConstructPro Builders',
        message: 'Project tracking and client management needed.',
        source: 'Advertisement',
        status: 'Qualified'
      },
      {
        fullName: 'Jennifer Taylor',
        email: 'jtaylor@edulearn.edu',
        phone: '+1-555-0110',
        company: 'EduLearn Academy',
        message: 'Student enrollment management CRM needed.',
        source: 'Other',
        status: 'New'
      },
      {
        fullName: 'Christopher Garcia',
        email: 'cgarcia@logisticspro.com',
        phone: '+1-555-0111',
        company: 'LogisticsPro Solutions',
        message: 'Fleet and client management integration.',
        source: 'Referral',
        status: 'Proposal Sent'
      },
      {
        fullName: 'Amanda White',
        email: 'awhite@designstudio.co',
        phone: '+1-555-0112',
        company: 'Design Studio Creative',
        message: 'Client project tracking for design agency.',
        source: 'Website',
        status: 'Converted'
      },
      {
        fullName: 'Daniel Harris',
        email: 'dharris@foodchain.com',
        phone: '+1-555-0113',
        company: 'FoodChain Restaurants',
        message: 'Multi-location customer loyalty program CRM.',
        source: 'Social Media',
        status: 'Contacted'
      },
      {
        fullName: 'Michelle Clark',
        email: 'mclark@legalease.com',
        phone: '+1-555-0114',
        company: 'LegalEase Partners',
        message: 'Case management and client communication tool.',
        source: 'Referral',
        status: 'Qualified'
      },
      {
        fullName: 'Kevin Robinson',
        email: 'krobinson@autoworld.com',
        phone: '+1-555-0115',
        company: 'AutoWorld Dealers',
        message: 'Car dealership CRM with inventory tracking.',
        source: 'Advertisement',
        status: 'New'
      },
      {
        fullName: 'Stephanie Lewis',
        email: 'slewis@travelex.com',
        phone: '+1-555-0116',
        company: 'TravelEx Adventures',
        message: 'Booking management and customer follow-up system.',
        source: 'Website',
        status: 'Proposal Sent'
      },
      {
        fullName: 'Brian Walker',
        email: 'bwalker@energygreen.com',
        phone: '+1-555-0117',
        company: 'EnergyGreen Solutions',
        message: 'Solar panel installation lead tracking.',
        source: 'Social Media',
        status: 'Converted'
      },
      {
        fullName: 'Nicole Hall',
        email: 'nhall@fashionista.com',
        phone: '+1-555-0118',
        company: 'Fashionista Boutique',
        message: 'E-commerce customer management and marketing.',
        source: 'Other',
        status: 'Lost'
      },
      {
        fullName: 'Ryan Young',
        email: 'ryoung@fitnesshub.com',
        phone: '+1-555-0119',
        company: 'FitnessHub Gyms',
        message: 'Membership management and retention CRM.',
        source: 'Referral',
        status: 'New'
      },
      {
        fullName: 'Laura King',
        email: 'lking@realestatepro.com',
        phone: '+1-555-0120',
        company: 'RealEstatePro Agency',
        message: 'Property listing and buyer management CRM.',
        source: 'Website',
        status: 'Contacted'
      },
      {
        fullName: 'Thomas Wright',
        email: 'twright@mediawave.com',
        phone: '+1-555-0121',
        company: 'MediaWave Studios',
        message: 'Content production client management.',
        source: 'Advertisement',
        status: 'Qualified'
      },
      {
        fullName: 'Jessica Lopez',
        email: 'jlopez@petcare.com',
        phone: '+1-555-0122',
        company: 'PetCare Veterinary',
        message: 'Pet owner records and appointment scheduling.',
        source: 'Social Media',
        status: 'Proposal Sent'
      },
      {
        fullName: 'Andrew Scott',
        email: 'ascott@cybershield.com',
        phone: '+1-555-0123',
        company: 'CyberShield Security',
        message: 'Client security audit tracking system.',
        source: 'Referral',
        status: 'Converted'
      },
      {
        fullName: 'Maria Gonzalez',
        email: 'mgonzalez@cleanpro.com',
        phone: '+1-555-0124',
        company: 'CleanPro Services',
        message: 'Service scheduling and customer feedback CRM.',
        source: 'Website',
        status: 'New'
      },
      {
        fullName: 'Steven Adams',
        email: 'sadams@pharmavita.com',
        phone: '+1-555-0125',
        company: 'PharmaVita Labs',
        message: 'Pharmaceutical sales rep territory management.',
        source: 'Other',
        status: 'Lost'
      }
    ];

    const leads = await Lead.insertMany(leadsData);
    console.log(`${leads.length} leads created.`);

    // Sample notes for various leads
    const notesData = [
      {
        leadId: leads[0]._id,
        content: 'Initial inquiry received via website contact form. High-value enterprise prospect.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[0]._id,
        content: 'Sent introductory email with product brochure and pricing tiers.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[1]._id,
        content: 'Referred by existing client at MegaCorp. Warm lead with high interest.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[2]._id,
        content: 'Demo scheduled for next Tuesday at 2 PM. Prepare finance-specific presentation.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[2]._id,
        content: 'Demo completed successfully. Decision maker was impressed with reporting features.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[3]._id,
        content: 'Sent proposal with startup-friendly pricing. Awaiting approval from their CTO.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[4]._id,
        content: 'Contract signed! Onboarding scheduled for next Monday. Assigned to Success team.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[5]._id,
        content: 'Lost to competitor offering lower pricing. Consider follow-up in 6 months.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[7]._id,
        content: 'HIPAA compliance documentation sent. Legal team is reviewing our security certifications.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[9]._id,
        content: 'Educational institution inquiry. May qualify for non-profit discount program.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[11]._id,
        content: 'Converted after 2-week trial. Very happy with project tracking features.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[14]._id,
        content: 'Auto dealership chain with 5 locations. Needs multi-branch support.',
        createdBy: 'Admin'
      },
      {
        leadId: leads[16]._id,
        content: 'Signed annual contract. Implementing lead tracking for solar installation pipeline.',
        createdBy: 'Admin'
      }
    ];

    const notes = await Note.insertMany(notesData);
    console.log(`${notes.length} notes created.`);

    console.log('\n--- Seed Summary ---');
    console.log(`Admin: admin@crm.com / admin123`);
    console.log(`Leads: ${leads.length}`);
    console.log(`Notes: ${notes.length}`);
    console.log('Seeding completed successfully!');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDB();
