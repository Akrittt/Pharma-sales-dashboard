import React from 'react';
import { Button } from './ui/Button';
import { TrendingUp, Users, Package } from 'lucide-react';

const LandingPage = ({ onGoToDashboard }) => (
  <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center py-10">
    <div className="text-center max-w-4xl mx-auto px-4">
      <h1 className="text-5xl font-bold text-gray-900 mb-6">
        Pharma Sales Insights Dashboard
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
        Transform your pharmaceutical sales data into actionable insights. 
        Upload, analyze, and visualize your sales performance with powerful 
        analytics tools designed for the pharma industry.
      </p>
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Sales Analytics</h3>
          <p className="text-gray-600">Track sales trends and performance across regions and products</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Rep Performance</h3>
          <p className="text-gray-600">Monitor and compare sales representative achievements</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Package className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Product Insights</h3>
          <p className="text-gray-600">Analyze product performance and market penetration</p>
        </div>
      </div>
      <Button onClick={onGoToDashboard} className="px-8 py-3 text-lg">
        Go to Dashboard →
      </Button>
    </div>
  </div>
);

export default LandingPage;