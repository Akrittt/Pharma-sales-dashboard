import React, { useState } from 'react';
import ChartsSection from './ChartsSection.jsx';
import DataTable from './DataTable.jsx';
import FilterBar from './FilterBar.jsx';
import { mockSalesData } from '../data/mockData';


const Dashboard = () => {
  const [data, setData] = useState(mockSalesData);
  const [filters, setFilters] = useState({ region: '', product: '', dateRange: '' });
  const [searchTerm, setSearchTerm] = useState('');
  
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Sales Dashboard</h2>
        <div className="text-sm text-gray-600">
          Last updated: {new Date().toLocaleDateString()}
        </div>
      </div>
      
      <FilterBar 
        filters={filters}
        setFilters={setFilters}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      
      <ChartsSection filters={filters} />
      
      <DataTable 
        data={data}
        filters={filters}
        searchTerm={searchTerm}
      />
    </div>
  );
};

export default Dashboard;