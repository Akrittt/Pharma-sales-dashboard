import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Upload, FileText } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { apiService } from '../services/api'; 

const UploadComponent = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setIsUploading(true);
     // Simulate API call
    setTimeout(() => {
      onUpload(file);
      setIsUploading(false);
      setFile(null);
    }, 2000);
  };

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <h2 className="text-xl font-semibold flex items-center">
          <Upload className="h-5 w-5 mr-2" />
          Upload Sales Data
        </h2>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-2">Upload CSV file</p>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          {file && (
            <div className="text-sm text-gray-600">
              Selected: {file.name}
            </div>
          )}
          <Button 
            onClick={handleUpload} 
            disabled={!file || isUploading}
            className="w-full"
          >
            {isUploading ? 'Uploading...' : 'Upload Data'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default UploadComponent;