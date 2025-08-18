export const mockSalesData = [
  { id: 1, date: '2024-01-15', region: 'North', product: 'Aspirin', representative: 'John Smith', quantity: 150, revenue: 4500 },
  { id: 2, date: '2024-01-20', region: 'South', product: 'Insulin', representative: 'Sarah Johnson', quantity: 80, revenue: 12000 },
  { id: 3, date: '2024-02-10', region: 'East', product: 'Vitamin D', representative: 'Mike Wilson', quantity: 200, revenue: 3000 },
  { id: 4, date: '2024-02-15', region: 'West', product: 'Aspirin', representative: 'Emily Davis', quantity: 120, revenue: 3600 },
  { id: 5, date: '2024-03-05', region: 'North', product: 'Insulin', representative: 'John Smith', quantity: 90, revenue: 13500 },
  { id: 6, date: '2024-03-12', region: 'South', product: 'Vitamin D', representative: 'Sarah Johnson', quantity: 180, revenue: 2700 },
];

export const mockRegionData = [
  { region: 'North', totalRevenue: 18000, totalUnits: 240 },
  { region: 'South', totalRevenue: 14700, totalUnits: 260 },
  { region: 'East', totalRevenue: 3000, totalUnits: 200 },
  { region: 'West',totalRevenue: 3600, totalUnits: 120 },
];

export const mockTrendData = [
  { period: 'Jan', totalRevenue: 16500 },
  { period: 'Feb', totalRevenue: 15600 },
  { period: 'Mar', totalRevenue: 16200 },
  { period: 'Apr', totalRevenue: 18900 },
  { period: 'May', totalRevenue: 20100 },
  { period: 'Jun', totalRevenue: 19800 },
];

export const mockProductData = [
  { productName: 'Insulin', totalRevenue: 25500, fill: '#8884d8' },
  { productName: 'Aspirin', totalRevenue: 8100, fill: '#82ca9d' },
  { productName: 'Vitamin D', totalRevenue: 5700, fill: '#ffc658' },
]
export const mockTopReps = [
  { salesRep: 'John Smith', totalRevenue:18000, totalUnits: 240 },
  { salesRep: 'Sarah Johnson', totalRevenue: 14700, totalUnits: 260 },
  { salesRep: 'Mike Wilson', totalRevenue: 3000, totalUnits: 200 },
  { salesRep: 'Emily Davis', totalRevenue: 3600, totalUnits: 120 },
];
