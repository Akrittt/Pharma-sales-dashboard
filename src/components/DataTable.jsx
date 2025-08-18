import React, { useState,useEffect, use } from 'react';
import { Card, CardHeader, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { apiService } from '../services/api';
import { useApi } from '../hooks/useApi';

const DataTable = ({ data, filters, searchTerm }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [salesData, setSalesData] = useState(data);
  const { data:salesDataResponse} = useApi(apiService.getSalesData, [filters]);

  // Filter and search data
  const filteredData = salesData.filter(item => {
    const matchesFilters = (!filters.region || item.region === filters.region) &&
                          (!filters.product || item.product === filters.product);
    const matchesSearch = !searchTerm || 
                         Object.values(item).some(value => 
                           value.toString().toLowerCase().includes(searchTerm.toLowerCase())
                         );
    return matchesFilters && matchesSearch;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    if (salesDataResponse) {
      setSalesData(salesDataResponse);
      console.log('Sales Data:', salesData);
    }
  }, [salesDataResponse]);


  return (
    <Card>
      <CardHeader>
        <h3 className="text-lg font-semibold">Sales Data</h3>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-2 font-medium">Date</th>
                <th className="text-left p-2 font-medium">Region</th>
                <th className="text-left p-2 font-medium">Product</th>
                <th className="text-left p-2 font-medium">Representative</th>
                <th className="text-left p-2 font-medium">Quantity</th>
                <th className="text-left p-2 font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-2">{item.date}</td>
                  <td className="p-2">{item.region}</td>
                  <td className="p-2">{item.productName}</td>
                  <td className="p-2">{item.salesRep}</td>
                  <td className="p-2">{item.unitsSold}</td>
                  <td className="p-2">${item.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-gray-600">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length} entries
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DataTable;
