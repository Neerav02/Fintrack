// ─── Mock Data for FinTrack Finance Dashboard ───────────────────────────────

const categories = [
  { id: 'food',          label: 'Food & Dining',      color: '#A35C58', icon: '🍔' }, /* Rust */
  { id: 'transport',     label: 'Transportation',     color: '#B0A398', icon: '🚗' }, /* Platinum */
  { id: 'shopping',      label: 'Shopping',           color: '#C5A059', icon: '🛍️' }, /* Champagne Gold */
  { id: 'entertainment', label: 'Entertainment',      color: '#C18B5E', icon: '🎭' }, /* Bronze */
  { id: 'utilities',     label: 'Utilities',          color: '#BFA972', icon: '💡' }, /* Muted Gold */
  { id: 'health',        label: 'Health & Medical',   color: '#8F8479', icon: '🏥' }, /* Dark Platinum */
  { id: 'education',     label: 'Education',          color: '#D4AF6A', icon: '📚' }, /* Warm Gold */
  { id: 'housing',       label: 'Housing & Rent',     color: '#854845', icon: '🏠' }, /* Deep Rust/Rose */
  { id: 'salary',        label: 'Salary',             color: '#C5A059', icon: '💼' }, /* Champagne Gold */
  { id: 'freelance',     label: 'Freelance',          color: '#BFA972', icon: '💻' }, /* Muted Gold */
  { id: 'investment',    label: 'Investment Returns', color: '#B0A398', icon: '📈' }, /* Platinum */
  { id: 'other',         label: 'Other',              color: '#A6724A', icon: '📦' }, /* Deep Bronze */
];

const transactions = [
  // January
  { id: 't001', date: '2025-01-03', description: 'Monthly Salary',         category: 'salary',        type: 'income',  amount: 85000, payee: 'Acme Corp' },
  { id: 't002', date: '2025-01-04', description: 'Rent Payment',           category: 'housing',       type: 'expense', amount: 22000, payee: 'City Apartments' },
  { id: 't003', date: '2025-01-05', description: 'Grocery Shopping',       category: 'food',          type: 'expense', amount: 3200,  payee: 'BigBazaar' },
  { id: 't004', date: '2025-01-08', description: 'Metro Card Recharge',    category: 'transport',     type: 'expense', amount: 500,   payee: 'DMRC' },
  { id: 't005', date: '2025-01-10', description: 'Netflix Subscription',   category: 'entertainment', type: 'expense', amount: 649,   payee: 'Netflix' },
  { id: 't006', date: '2025-01-12', description: 'New Laptop Bag',         category: 'shopping',      type: 'expense', amount: 2800,  payee: 'Amazon' },
  { id: 't007', date: '2025-01-15', description: 'Freelance Project',      category: 'freelance',     type: 'income',  amount: 18000, payee: 'StartupXYZ' },
  { id: 't008', date: '2025-01-18', description: 'Electricity Bill',       category: 'utilities',     type: 'expense', amount: 1450,  payee: 'BESCOM' },
  { id: 't009', date: '2025-01-20', description: 'Doctor Visit',           category: 'health',        type: 'expense', amount: 800,   payee: 'Apollo Clinic' },
  { id: 't010', date: '2025-01-22', description: 'Restaurant Dinner',      category: 'food',          type: 'expense', amount: 1800,  payee: 'Olive Garden' },
  { id: 't011', date: '2025-01-25', description: 'Udemy Course',           category: 'education',     type: 'expense', amount: 1200,  payee: 'Udemy' },
  { id: 't012', date: '2025-01-28', description: 'Mutual Fund Return',     category: 'investment',    type: 'income',  amount: 5200,  payee: 'HDFC Mutual Fund' },

  // February
  { id: 't013', date: '2025-02-01', description: 'Monthly Salary',         category: 'salary',        type: 'income',  amount: 85000, payee: 'Acme Corp' },
  { id: 't014', date: '2025-02-02', description: 'Rent Payment',           category: 'housing',       type: 'expense', amount: 22000, payee: 'City Apartments' },
  { id: 't015', date: '2025-02-05', description: 'Weekend Groceries',      category: 'food',          type: 'expense', amount: 2900,  payee: 'Reliance Smart' },
  { id: 't016', date: '2025-02-08', description: 'Cab Rides',              category: 'transport',     type: 'expense', amount: 1200,  payee: 'Ola' },
  { id: 't017', date: '2025-02-10', description: 'Movie Night',            category: 'entertainment', type: 'expense', amount: 900,   payee: 'PVR Cinemas' },
  { id: 't018', date: '2025-02-12', description: 'Clothes Shopping',       category: 'shopping',      type: 'expense', amount: 4500,  payee: 'Zara' },
  { id: 't019', date: '2025-02-15', description: 'Freelance Web Design',   category: 'freelance',     type: 'income',  amount: 22000, payee: 'TechStartup' },
  { id: 't020', date: '2025-02-18', description: 'Internet & Phone',       category: 'utilities',     type: 'expense', amount: 999,   payee: 'Airtel' },
  { id: 't021', date: '2025-02-20', description: 'Pharmacy',               category: 'health',        type: 'expense', amount: 450,   payee: 'MedPlus' },
  { id: 't022', date: '2025-02-22', description: 'Coffee & Snacks',        category: 'food',          type: 'expense', amount: 620,   payee: 'Starbucks' },
  { id: 't023', date: '2025-02-25', description: 'React Course',           category: 'education',     type: 'expense', amount: 2000,  payee: 'Frontend Masters' },
  { id: 't024', date: '2025-02-28', description: 'Dividend Income',        category: 'investment',    type: 'income',  amount: 3100,  payee: 'ICICI Bank' },

  // March
  { id: 't025', date: '2025-03-03', description: 'Monthly Salary',         category: 'salary',        type: 'income',  amount: 85000, payee: 'Acme Corp' },
  { id: 't026', date: '2025-03-04', description: 'Rent Payment',           category: 'housing',       type: 'expense', amount: 22000, payee: 'City Apartments' },
  { id: 't027', date: '2025-03-06', description: 'Grocery & Household',    category: 'food',          type: 'expense', amount: 3800,  payee: 'DMart' },
  { id: 't028', date: '2025-03-09', description: 'Fuel',                   category: 'transport',     type: 'expense', amount: 2000,  payee: 'HP Petrol Pump' },
  { id: 't029', date: '2025-03-11', description: 'Spotify Premium',        category: 'entertainment', type: 'expense', amount: 119,   payee: 'Spotify' },
  { id: 't030', date: '2025-03-13', description: 'Sports Gear',            category: 'shopping',      type: 'expense', amount: 6200,  payee: 'Decathlon' },
  { id: 't031', date: '2025-03-15', description: 'Consulting Project',     category: 'freelance',     type: 'income',  amount: 30000, payee: 'ConsultCo' },
  { id: 't032', date: '2025-03-16', description: 'Water Bill',             category: 'utilities',     type: 'expense', amount: 350,   payee: 'BWSSB' },
  { id: 't033', date: '2025-03-19', description: 'Gym Membership',         category: 'health',        type: 'expense', amount: 2000,  payee: 'Gold\'s Gym' },
  { id: 't034', date: '2025-03-21', description: 'Team Lunch',             category: 'food',          type: 'expense', amount: 1400,  payee: 'Barbeque Nation' },
  { id: 't035', date: '2025-03-23', description: 'Book Purchase',          category: 'education',     type: 'expense', amount: 800,   payee: 'Amazon Books' },
  { id: 't036', date: '2025-03-28', description: 'Stock Gains',            category: 'investment',    type: 'income',  amount: 7800,  payee: 'Zerodha' },

  // April
  { id: 't037', date: '2025-04-01', description: 'Monthly Salary',         category: 'salary',        type: 'income',  amount: 85000, payee: 'Acme Corp' },
  { id: 't038', date: '2025-04-02', description: 'Rent Payment',           category: 'housing',       type: 'expense', amount: 22000, payee: 'City Apartments' },
  { id: 't039', date: '2025-04-05', description: 'Grocery Shopping',       category: 'food',          type: 'expense', amount: 2600,  payee: 'BigBazaar' },
  { id: 't040', date: '2025-04-07', description: 'Uber Rides',             category: 'transport',     type: 'expense', amount: 980,   payee: 'Uber' },
  { id: 't041', date: '2025-04-10', description: 'Concert Tickets',        category: 'entertainment', type: 'expense', amount: 3500,  payee: 'BookMyShow' },
  { id: 't042', date: '2025-04-13', description: 'Watch Purchase',         category: 'shopping',      type: 'expense', amount: 8900,  payee: 'Myntra' },
  { id: 't043', date: '2025-04-15', description: 'Website Freelance',      category: 'freelance',     type: 'income',  amount: 25000, payee: 'Digital Agency' },
  { id: 't044', date: '2025-04-18', description: 'Gas Bill',               category: 'utilities',     type: 'expense', amount: 250,   payee: 'Indraprastha Gas' },
  { id: 't045', date: '2025-04-20', description: 'Health Checkup',         category: 'health',        type: 'expense', amount: 3200,  payee: 'Fortis Hospital' },
  { id: 't046', date: '2025-04-23', description: 'Food Delivery',          category: 'food',          type: 'expense', amount: 1100,  payee: 'Swiggy' },
  { id: 't047', date: '2025-04-25', description: 'Workshop Fee',           category: 'education',     type: 'expense', amount: 4500,  payee: 'Dev Conference' },
  { id: 't048', date: '2025-04-29', description: 'FD Interest',            category: 'investment',    type: 'income',  amount: 4200,  payee: 'SBI' },

  // May
  { id: 't049', date: '2025-05-02', description: 'Monthly Salary',         category: 'salary',        type: 'income',  amount: 85000, payee: 'Acme Corp' },
  { id: 't050', date: '2025-05-03', description: 'Rent Payment',           category: 'housing',       type: 'expense', amount: 22000, payee: 'City Apartments' },
  { id: 't051', date: '2025-05-06', description: 'Weekend Groceries',      category: 'food',          type: 'expense', amount: 3100,  payee: 'Reliance Smart' },
  { id: 't052', date: '2025-05-08', description: 'Flight Booking',         category: 'transport',     type: 'expense', amount: 8500,  payee: 'IndiGo' },
  { id: 't053', date: '2025-05-11', description: 'Amazon Prime',           category: 'entertainment', type: 'expense', amount: 299,   payee: 'Amazon' },
  { id: 't054', date: '2025-05-14', description: 'Home Appliance',         category: 'shopping',      type: 'expense', amount: 15000, payee: 'Croma' },
  { id: 't055', date: '2025-05-16', description: 'App Development',        category: 'freelance',     type: 'income',  amount: 40000, payee: 'Product Studio' },
  { id: 't056', date: '2025-05-18', description: 'Broadband Bill',         category: 'utilities',     type: 'expense', amount: 649,   payee: 'JioFiber' },
  { id: 't057', date: '2025-05-21', description: 'Dental Visit',           category: 'health',        type: 'expense', amount: 1800,  payee: 'Dental Clinic' },
  { id: 't058', date: '2025-05-24', description: 'Lunch Meetings',         category: 'food',          type: 'expense', amount: 2200,  payee: 'Various' },
  { id: 't059', date: '2025-05-27', description: 'Online Course Renewal',  category: 'education',     type: 'expense', amount: 3000,  payee: 'Coursera' },
  { id: 't060', date: '2025-05-30', description: 'Mutual Fund Return',     category: 'investment',    type: 'income',  amount: 6800,  payee: 'SBI Mutual Fund' },

  // June
  { id: 't061', date: '2025-06-02', description: 'Monthly Salary',         category: 'salary',        type: 'income',  amount: 92000, payee: 'Acme Corp' },
  { id: 't062', date: '2025-06-03', description: 'Rent Payment',           category: 'housing',       type: 'expense', amount: 22000, payee: 'City Apartments' },
  { id: 't063', date: '2025-06-06', description: 'Grocery Shopping',       category: 'food',          type: 'expense', amount: 2800,  payee: 'DMart' },
  { id: 't064', date: '2025-06-09', description: 'Petrol',                 category: 'transport',     type: 'expense', amount: 2500,  payee: 'Shell' },
  { id: 't065', date: '2025-06-11', description: 'Gaming Subscription',    category: 'entertainment', type: 'expense', amount: 499,   payee: 'PlayStation Plus' },
  { id: 't066', date: '2025-06-14', description: 'Furniture',              category: 'shopping',      type: 'expense', amount: 12000, payee: 'IKEA' },
  { id: 't067', date: '2025-06-16', description: 'Freelance UI Design',    category: 'freelance',     type: 'income',  amount: 28000, payee: 'Design Agency' },
  { id: 't068', date: '2025-06-18', description: 'Electricity Bill',       category: 'utilities',     type: 'expense', amount: 1800,  payee: 'BESCOM' },
  { id: 't069', date: '2025-06-21', description: 'Health Insurance',       category: 'health',        type: 'expense', amount: 4500,  payee: 'Star Health' },
  { id: 't070', date: '2025-06-24', description: 'Restaurant & Cafe',      category: 'food',          type: 'expense', amount: 2400,  payee: 'Various' },
  { id: 't071', date: '2025-06-26', description: 'Tech Books',             category: 'education',     type: 'expense', amount: 1500,  payee: 'O\'Reilly' },
  { id: 't072', date: '2025-06-30', description: 'Stock Portfolio Gain',   category: 'investment',    type: 'income',  amount: 9200,  payee: 'Groww' },
];

const monthlyData = [
  { month: 'Jan', income: 108200, expenses: 34899, savings: 73301 },
  { month: 'Feb', income: 113100, expenses: 35568, savings: 77532 },
  { month: 'Mar', income: 129800, expenses: 38669, savings: 91131 },
  { month: 'Apr', income: 121200, expenses: 43530, savings: 77670 },
  { month: 'May', income: 138800, expenses: 56548, savings: 82252 },
  { month: 'Jun', income: 136200, expenses: 47999, savings: 88201 },
];

const budgetLimits = {
  food:          8000,
  transport:     5000,
  shopping:      12000,
  entertainment: 4000,
  utilities:     4000,
  health:        6000,
  education:     5000,
  housing:       25000,
};

export { categories, transactions, monthlyData, budgetLimits };
