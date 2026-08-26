import seedPool from './seedPool.js';

async function seed() {
  const client = await seedPool.connect();
  try {
    await client.query('BEGIN');

    // Truncate all data tables before re-seeding
    await client.query('TRUNCATE TABLE payment_reminders, receivables, invoice_line_items, sales_invoices, payables, targets, tasks, products, cross_sell_pairs, customers, users, branches, companies CASCADE');

    const bcrypt = (await import('bcryptjs')).default;
    const { v4: uuidv4 } = await import('uuid');

    // Seed Company
    const companyId = uuidv4();
    await client.query(
      `INSERT INTO companies (id, name, gstin, pan, tally_company_name, settings)
       VALUES ($1, 'Demo Company Ltd.', '27AABCG1234M1Z0', 'AABCG1234M', 'Demo Company', $2)`,
      [companyId, JSON.stringify({ theme: 'violet', currency: 'INR', timezone: 'Asia/Kolkata' })]
    );

    // Seed Branch
    const branchId = uuidv4();
    await client.query(
      `INSERT INTO branches (id, company_id, name, code, state, city, pincode)
       VALUES ($1, $2, 'Mumbai HO', 'MUM-HO', 'Maharashtra', 'Mumbai', '400001')`,
      [branchId, companyId]
    );

    // Seed Users (single admin account)
    const passwordHash = await bcrypt.hash('admin', 12);
    const roles = [
      ['Administrator', 'admin@gmail.com', 'super_admin'],
    ];

    const userIds = {};
    for (const [name, email, role] of roles) {
      const id = uuidv4();
      userIds[role] = id;
      await client.query(
        `INSERT INTO users (id, company_id, branch_id, email, password_hash, full_name, role)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [id, companyId, branchId, email, passwordHash, name, role]
      );
    }
    const adminUserId = userIds['super_admin'];

    // Seed Customers
    const customers = [
      ['Megha Compusoft', 'MEGHA-001', 'active', 98, 500000, '411001', 'Pune', 'Maharashtra', '+919876543210', 'accounts@meghacomp.com'],
      ['Reliance Digital', 'REL-002', 'active', 92, 1200000, '400001', 'Mumbai', 'Maharashtra', '+919812345678', 'billing@reliancedigital.com'],
      ['Tata Consulting', 'TCS-003', 'active', 85, 850000, '380001', 'Ahmedabad', 'Gujarat', '+919909090909', 'finance@tataconsulting.com'],
      ['Infosys Ltd', 'INFY-004', 'at_risk', 45, 320000, '560001', 'Bengaluru', 'Karnataka', '+919845678901', 'payables@infosys.com'],
      ['Wipro Tech', 'WIPRO-005', 'active', 88, 678000, '411045', 'Pune', 'Maharashtra', null, 'accounts@wipro.com'],
      ['Adani Green', 'ADANI-006', 'at_risk', 40, 950000, '380002', 'Ahmedabad', 'Gujarat', '+919925566778', null],
      ['HDFC Bank', 'HDFC-007', 'active', 95, 2000000, '400020', 'Mumbai', 'Maharashtra', '+919800123456', 'treasury@hdfcbank.com'],
      ['Sun Pharma', 'SUN-008', 'inactive', 25, 150000, '382210', 'Vadodara', 'Gujarat', null, null],
      ['Larsen & Toubro', 'LT-009', 'active', 80, 750000, '400072', 'Mumbai', 'Maharashtra', '+919811223344', 'ap@lnt.com'],
      ['Maruti Suzuki', 'MARUTI-010', 'lost', 10, 50000, '122001', 'Gurgaon', 'Haryana', '+919810010010', 'vendor@maruti.com'],
    ];

    const customerIds = {};
    for (const [name, tallyId, health, score, outstanding, pincode, city, state, phone, email] of customers) {
      const id = uuidv4();
      customerIds[name] = id;
      await client.query(
        `INSERT INTO customers (id, company_id, tally_ledger_name, tally_ledger_id, display_name, state, city, billing_pincode,
         health_status, health_score, total_outstanding, salesperson_id, credit_limit, days_since_last_bill, last_bill_date, phone, email)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`,
        [id, companyId, name, tallyId, name, state, city, pincode, health, score, outstanding,
         adminUserId, outstanding * 2, 
         health === 'lost' ? 180 : health === 'inactive' ? 90 : health === 'at_risk' ? 45 : 5,
         '2026-06-01', phone, email]
      );
    }

    // Seed Products
    const products = [
      ['Laptop Pro X1', 'TechBrand', 'Electronics', 'Laptops', '84713010', 85000, 150, 300, 'MUM-01'],
      ['Smartphone Y2', 'TechBrand', 'Electronics', 'Smartphones', '85171210', 45000, 300, 400, 'MUM-01'],
      ['Tablet Z3', 'GadgetCorp', 'Electronics', 'Tablets', '84713020', 35000, 200, 250, 'MUM-01'],
      ['Office Chair', 'FurniPro', 'Furniture', 'Chairs', '94013000', 12000, 500, 350, 'MUM-WH2'],
      ['Standing Desk', 'FurniPro', 'Furniture', 'Desks', '94033000', 28000, 100, 500, 'MUM-WH2'],
      ['LED Monitor 27"', 'TechBrand', 'Electronics', 'Monitors', '85285200', 22000, 250, 300, 'MUM-01'],
      ['Wireless Mouse', 'GadgetCorp', 'Electronics', 'Accessories', '84716040', 2500, 800, 150, 'MUM-01'],
      ['USB-C Hub', 'GadgetCorp', 'Electronics', 'Accessories', '84718000', 4500, 600, 200, 'MUM-01'],
      ['Network Switch', 'NetBrand', 'Networking', 'Switches', '85176200', 18000, 150, 400, 'MUM-WH2'],
      ['Server Rack', 'NetBrand', 'Networking', 'Infrastructure', '94032000', 65000, 50, 800, 'MUM-WH2'],
    ];

    const productIds = {};
    for (const [name, brand, category, subCat, hsn, rate, stock, value] of products) {
      const id = uuidv4();
      productIds[name] = id;
      await client.query(
        `INSERT INTO products (id, company_id, tally_item_name, brand, category, sub_category, hsn_code, sale_rate, current_stock, stock_value, avg_daily_movement, days_on_hand)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
        [id, companyId, name, brand, category, subCat, hsn, rate, stock, value, Math.ceil(stock/7), Math.ceil(stock/(stock/7))]
      );
    }

    // Seed Sales Invoices
    const states = ['Maharashtra', 'Gujarat', 'Karnataka', 'Haryana'];
    const cities = ['Mumbai', 'Pune', 'Ahmedabad', 'Bengaluru', 'Gurgaon'];
    const pincodes = ['400001', '411001', '380001', '560001', '122001'];
    
    const customerList = Object.entries(customerIds);
    const productList = Object.entries(productIds);
    const salespersonIds = [adminUserId, adminUserId];

    for (let i = 1; i <= 50; i++) {
      const invoiceId = uuidv4();
      const cust = customerList[i % customerList.length];
      const state = states[i % states.length];
      const city = cities[i % cities.length];
      const pincode = pincodes[i % pincodes.length];
      const monthOffset = Math.floor(i / 4);
      const date = new Date(2026, 5 - monthOffset, (i % 28) + 1);
      const totalAmount = Math.round((50000 + Math.random() * 400000) * 100) / 100;
      const outstanding = i % 7 === 0 ? Math.round(totalAmount * (0.2 + Math.random() * 0.8) * 100) / 100 : 0;

      await client.query(
        `INSERT INTO sales_invoices (id, company_id, branch_id, tally_voucher_no, invoice_no, invoice_date, customer_id, salesperson_id, state, city, pincode, total_amount, outstanding_amount, due_date, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`,
        [invoiceId, companyId, branchId, `TV-${1000 + i}`, `INV-2026-${String(i).padStart(4, '0')}`,
         date, cust[1], salespersonIds[i % 2], state, city, pincode, totalAmount, outstanding,
         new Date(date.getTime() + 30 * 86400000).toISOString().split('T')[0],
         outstanding === 0 ? 'paid' : 'open']
      );

      // Line items
      const numItems = 1 + Math.floor(Math.random() * 3);
      for (let j = 0; j < numItems; j++) {
        const prod = productList[(i + j) % productList.length];
        const qty = 1 + Math.floor(Math.random() * 5);
        const rate = [85000, 45000, 35000, 12000, 28000, 22000, 2500, 4500, 18000, 65000][(i + j) % 10];
        const lineAmount = qty * rate;
        await client.query(
          `INSERT INTO invoice_line_items (invoice_id, product_id, brand, category, sub_category, item_name, quantity, rate, gross_amount, tax_amount, total_amount)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
          [invoiceId, prod[1], 
           ['TechBrand', 'GadgetCorp', 'FurniPro', 'NetBrand'][(i + j) % 4],
           ['Electronics', 'Furniture', 'Networking'][(i + j) % 3],
           ['Laptops', 'Smartphones', 'Desks', 'Accessories', 'Switches'][(i + j) % 5],
           prod[0], qty, rate, lineAmount, Math.round(lineAmount * 0.18), Math.round(lineAmount * 1.18)]
        );
      }
    }

    // Seed Receivables (with invoice status, paid amounts, payment links)
    for (let i = 1; i <= 7; i++) {
      const cust = customerList[i % customerList.length];
      const amount = Math.round((20000 + Math.random() * 300000) * 100) / 100;
      const overdueDays = [15, 30, 45, 60, 90, 120, 180][i % 7];
      const bucket = overdueDays <= 30 ? '0-30' : overdueDays <= 60 ? '31-60' : overdueDays <= 90 ? '61-90' : '90+';
      const interestRate = 18 + Math.floor(Math.random() * 6);
      const interest = Math.round((amount * interestRate * overdueDays) / 36500 * 100) / 100;

      // Mixed invoice statuses for demo
      const invoiceSent = i !== 1; // invoice 1 = not sent
      const paidAmount = i === 7 ? amount : (i === 5 ? Math.round(amount * 0.4) : 0); // last one fully paid, #5 partial
      const paymentLink = invoiceSent ? `https://pay.puchoxbi.com/invoice/${i * 10}` : null;

      await client.query(
        `INSERT INTO receivables (id, company_id, customer_id, invoice_no, invoice_date, due_date, total_amount, outstanding_amount, overdue_days, aging_bucket, interest_accrued, annual_interest_rate, follow_up_count, invoice_sent, paid_amount, payment_link, invoice_sent_date)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`,
        [uuidv4(), companyId, cust[1], `INV-2026-${String(i * 10).padStart(4, '0')}`,
         new Date(Date.now() - (overdueDays + 30) * 86400000).toISOString().split('T')[0],
         new Date(Date.now() - overdueDays * 86400000).toISOString().split('T')[0],
         amount, amount - paidAmount, overdueDays, bucket, interest, interestRate, Math.floor(Math.random() * 5),
         invoiceSent, paidAmount, paymentLink,
         invoiceSent ? new Date(Date.now() - overdueDays * 86400000).toISOString().split('T')[0] : null]
      );
    }

    // Seed Tasks
    const taskTypes = ['collection', 'dispatch', 'follow_up', 'sales', 'inventory', 'compliance'];
    const statuses = ['open', 'open', 'open', 'in_progress', 'completed', 'overdue', 'overdue', 'open'];
    for (let i = 0; i < 15; i++) {
      await client.query(
        `INSERT INTO tasks (id, company_id, branch_id, task_type, title, priority, status, due_date, assigned_to, assigned_by, linked_customer_id, source_module, carry_count, escalation_level)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
        [uuidv4(), companyId, branchId,
         taskTypes[i % 6],
         ['Follow up on overdue payment', 'Dispatch order #INV-234', 'GST filing verification', 'Quarterly sales review', 'Stock replenishment check', 'Customer onboarding task'][i % 6],
         Math.ceil(Math.random() * 5),
         statuses[i % statuses.length],
         new Date(Date.now() + (i % 3 - 1) * 86400000).toISOString().split('T')[0],
adminUserId,
          adminUserId,
         customerIds[Object.keys(customerIds)[i % 10]],
         taskTypes[i % 6],
         Math.floor(Math.random() * 3),
         Math.floor(Math.random() * 3),
        ]
      );
    }

    // Seed Targets
    const targetTypes = ['salesperson', 'customer', 'area', 'product'];
    const periods = [
      ['monthly', '2026-06-01', '2026-06-30'],
      ['quarterly', '2026-04-01', '2026-06-30'],
      ['yearly', '2026-01-01', '2026-12-31'],
    ];
    for (const [ptype, pstart, pend] of periods) {
      for (const ttype of targetTypes) {
        await client.query(
          `INSERT INTO targets (id, company_id, branch_id, target_type, period_type, period_start, period_end, target_amount, achieved_amount, achievement_percent, variance_amount, status)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
          [uuidv4(), companyId, branchId, ttype, ptype, pstart, pend,
           Math.round(Math.random() * 5000000 + 1000000),
           Math.round(Math.random() * 5000000),
           Math.round(Math.random() * 100),
           Math.round(Math.random() * 1000000 - 500000),
           Math.random() > 0.7 ? 'green' : Math.random() > 0.5 ? 'yellow' : 'red']
        );
      }
    }

    await client.query('COMMIT');
    console.log('Seed data inserted successfully.');
    console.log('---');
    console.log('Default login:');
    console.log('  Email: admin@gmail.com');
    console.log('  Password: admin');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Seed failed:', err.message);
    throw err;
  } finally {
    client.release();
  }
}

seed().then(() => process.exit(0)).catch(() => process.exit(1));
