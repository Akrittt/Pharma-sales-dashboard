import React from 'react';
import UploadComponent from './UploadComponent';

const UploadPage = ({ onUpload }) => (
  <div className="max-w-2xl mx-auto py-12">
    <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Upload Sales Data</h2>
    <UploadComponent onUpload={onUpload} />
    <div className="mt-8 text-sm text-gray-600 text-center">
      <p>Supported formats: CSV</p>
      <p>Expected columns: date, region, product, representative, quantity, revenue</p>
    </div>
  </div>
);

export default UploadPage;