import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardHeader, CardContent } from './ui/Card';
import { mockRegionData, mockTrendData, mockProductData, mockTopReps } from '../data/mockData';
import { useApi } from '../hooks/useApi';
import { apiService } from '../services/api';
const ChartsSection = ({ filters }) => {
  const [regionData, setRegionData] = useState(mockRegionData);
  const [trendData, setTrendData] = useState(mockTrendData);
  const [productData, setProductData] = useState(mockProductData);
  const [topReps, setTopReps] = useState(mockTopReps);
  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#8dd1e1"];

  const { data: regionDataResponse } = useApi(apiService.getSalesByRegion, [filters]);
  const { data:trendDataResponse } = useApi(apiService.getSalesTrend, [filters]);
  const { data: productDataResponse } = useApi(apiService.getTopProducts, [filters]);
  const { data: topRepsResponse } = useApi(apiService.getTopReps, [filters]);

  useEffect(() => {
    if (regionDataResponse) {
      setRegionData(regionDataResponse.data);
      console.log('Region Data:', regionDataResponse.data);
    }
    if (trendDataResponse) {
      setTrendData(trendDataResponse.data);
      console.log('Trend Data:', trendDataResponse.data);
    }
    if (productDataResponse) {
      setProductData(productDataResponse.data);
      console.log('Product Data:', productDataResponse.data);
    }
    if (topRepsResponse) {
      setTopReps(topRepsResponse.data);
      console.log('Top Reps Data:', topRepsResponse.data);
    }
  }, [regionDataResponse, productDataResponse, topRepsResponse]);

  return (
    <div className="grid grid-cols-1 gap-6">
      {/* Sales by Region */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Sales by Region</h3>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={regionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="region" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalRevenue" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Sales Trend */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Sales Trend Over Time</h3>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="period" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="totalRevenue" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Products */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Top Products</h3>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={productData}
                cx="50%"
                cy="50%"
                label={false}
                outerRadius={130}
                dataKey="totalRevenue"
              >
                {productData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
                
              <Legend
                layout="vertical"
                align="right"
                verticalAlign="middle"
                formatter={(value, entry) => {
                  const { productName, totalRevenue } = entry.payload;
                  const total = productData.reduce((sum, d) => sum + d.totalRevenue, 0);
                  const percent = ((totalRevenue / total) * 100).toFixed(0);
                  return `${productName} (${percent}%)`;
                }}
              />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Sales Reps */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Top Sales Representatives</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {topReps.map((rep, index) => (
              <div key={rep.salesRep} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{rep.salesRep}</div>
                    <div className="text-sm text-gray-600">{rep.totalUnits} sales</div>
                  </div>
                </div>
                <div className="text-lg font-semibold text-green-600">
                  ${rep.totalRevenue.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChartsSection;