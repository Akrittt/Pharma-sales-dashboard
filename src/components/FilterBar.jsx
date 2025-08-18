import React from 'react';
import { Card, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Search, Filter } from 'lucide-react';

const FiltersBar = ({ filters, setFilters, searchTerm, setSearchTerm }) => {
  return (
    <Card className="mb-6">
      <CardContent className="">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center py-4 pb-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full"
            />
          </div>

          <Select
            value={filters.region}
            onChange={(e) => setFilters({ ...filters, region: e.target.value })}
          >
            <option value="">All Regions</option>
            <option value="North">North</option>
            <option value="South">South</option>
            <option value="East">East</option>
            <option value="West">West</option>
          </Select>

          <Select
            value={filters.product}
            onChange={(e) => setFilters({ ...filters, product: e.target.value })}
          >
            <option value="">All Products</option>
            <option value="Aspirin">Aspirin</option>
            <option value="Insulin">Insulin</option>
            <option value="Vitamin D">Vitamin D</option>
          </Select>

          <Button
            variant="outline"
            onClick={() => {
              setFilters({ region: '', product: '', dateRange: '' });
              setSearchTerm('');
            }}
            className='flex items-center justify-center'
          >
            <Filter className="h-4 w-4 mr-2" />
            Clear Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default FiltersBar;