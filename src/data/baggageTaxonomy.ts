// Baggage Taxonomy Data from CSV
// Parsed from taxonomy (2).csv with id-based hierarchy

// Level 1: Top-level topics (id without dots)
export const baggageTopics = [
  { name: 'Bag Tracking', percentage: '34.74%' },
  { name: 'Bag Damage', percentage: '16.04%' },
  { name: 'Bag Delivery', percentage: '11.96%' },
  { name: 'Expense Reimbursement', percentage: '7.76%' },
  { name: 'Bag Loss', percentage: '7.34%' },
  { name: 'Other', percentage: '7.20%' },
  { name: 'Bag Fees', percentage: '4.28%' },
  { name: 'Lost Item', percentage: '4.20%' },
  { name: 'Bag Retrieval', percentage: '2.82%' },
  { name: 'Bag Transfer', percentage: '1.84%' },
  { name: 'Missing Contents', percentage: '1.82%' },
];

// Level 2: Child topics for each L1 topic (id with one dot like 1.1, 1.2)
// Percentages are relative to the parent L1 topic
export const baggageChildTopics: Record<string, Array<{ name: string; percentage: string; isOthers?: boolean }>> = {
  'Bag Tracking': [
    { name: 'Status Update', percentage: '46.41%' },
    { name: 'Bag Location', percentage: '9.03%' },
    { name: 'Other Bag Tracking', percentage: '8.85%', isOthers: true },
  ],
  'Bag Delivery': [
    { name: 'Delivery Status', percentage: '12.10%' },
    { name: 'Other Bag Delivery', percentage: '6.22%', isOthers: true },
    { name: 'Delivery Scheduling', percentage: '3.81%' },
  ],
  'Bag Loss': [
    { name: 'Other Bag Loss', percentage: '5.77%', isOthers: true },
    { name: 'Tracing Status', percentage: '4.52%' },
    { name: 'Loss Reporting', percentage: '3.29%' },
  ],
};

// Level 3: Grandchild topics (id with two dots like 1.1.1)
// No L3 data in the current CSV - all entries are either level 1 or level 2
export const baggageGrandchildTopics: Record<string, Array<{ name: string; percentage: string; isOthers?: boolean }>> = {};
