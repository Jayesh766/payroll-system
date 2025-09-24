import React, { useState } from 'react';
import { Employee } from '../types/employee';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Search, TreePine, TrendingUp, TrendingDown, Clock } from 'lucide-react';

interface DataStructureVisualizerProps {
  employees: Employee[];
  onSearch: (id: number) => Employee | null;
  onGetTopPaid: (n: number) => Employee[];
  onGetLowestPaid: (n: number) => Employee[];
}

export const DataStructureVisualizer: React.FC<DataStructureVisualizerProps> = ({
  employees,
  onSearch,
  onGetTopPaid,
  onGetLowestPaid
}) => {
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState<Employee | null>(null);
  const [searchTime, setSearchTime] = useState<number>(0);
  const [topN, setTopN] = useState(5);
  const [bottomN, setBottomN] = useState(5);

  const handleBSTSearch = () => {
    const id = parseInt(searchId);
    if (isNaN(id)) return;

    const startTime = performance.now();
    const result = onSearch(id);
    const endTime = performance.now();
    
    setSearchResult(result);
    setSearchTime(endTime - startTime);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const calculateComplexity = (operation: string, n: number) => {
    switch (operation) {
      case 'search':
        return `O(log n) where n = ${employees.length}`;
      case 'heap':
        return `O(n log n) where n = ${employees.length}`;
      case 'traversal':
        return `O(n) where n = ${employees.length}`;
      default:
        return 'O(1)';
    }
  };

  const topPaidEmployees = onGetTopPaid(topN);
  const lowestPaidEmployees = onGetLowestPaid(bottomN);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TreePine className="w-6 h-6" />
            Data Structure Visualizer & Performance Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="bst" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="bst">BST Search</TabsTrigger>
              <TabsTrigger value="maxheap">Max Heap</TabsTrigger>
              <TabsTrigger value="minheap">Min Heap</TabsTrigger>
              <TabsTrigger value="complexity">Complexity</TabsTrigger>
            </TabsList>

            <TabsContent value="bst" className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Binary Search Tree (BST) - Employee Lookup</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Search for employees by ID with O(log n) time complexity. BST maintains sorted order by employee ID.
                </p>
                
                <div className="flex gap-4 items-end">
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-1">Employee ID</label>
                    <Input
                      type="number"
                      value={searchId}
                      onChange={(e) => setSearchId(e.target.value)}
                      placeholder="Enter employee ID to search..."
                    />
                  </div>
                  <Button onClick={handleBSTSearch}>
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>

                {searchResult && (
                  <div className="mt-4 p-4 bg-white rounded border">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Search Result</h4>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        {searchTime.toFixed(3)}ms
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p><strong>Name:</strong> {searchResult.name}</p>
                        <p><strong>Department:</strong> {searchResult.department}</p>
                        <p><strong>Position:</strong> {searchResult.position}</p>
                      </div>
                      <div>
                        <p><strong>Base Salary:</strong> {formatCurrency(searchResult.baseSalary)}</p>
                        <p><strong>Net Salary:</strong> {formatCurrency(
                          searchResult.baseSalary + searchResult.allowances - searchResult.deductions
                        )}</p>
                      </div>
                    </div>
                  </div>
                )}

                {searchId && !searchResult && searchTime > 0 && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded">
                    <p className="text-red-700">Employee with ID {searchId} not found.</p>
                    <p className="text-sm text-red-600">Search completed in {searchTime.toFixed(3)}ms</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="maxheap" className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Max Heap - Highest Paid Employees</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Uses max heap to efficiently find top N highest-paid employees with O(n log n) complexity.
                </p>
                
                <div className="flex gap-4 items-end mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Number of employees</label>
                    <Input
                      type="number"
                      value={topN}
                      onChange={(e) => setTopN(parseInt(e.target.value) || 5)}
                      min="1"
                      max="20"
                      className="w-32"
                    />
                  </div>
                  <Button onClick={() => setTopN(topN)}>
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Get Top {topN}
                  </Button>
                </div>

                <div className="space-y-2">
                  {topPaidEmployees.map((employee, index) => (
                    <div key={employee.id} className="flex items-center justify-between p-3 bg-white rounded border">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">#{index + 1}</Badge>
                        <div>
                          <p className="font-medium">{employee.name}</p>
                          <p className="text-sm text-gray-600">{employee.department}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          {formatCurrency(employee.baseSalary + employee.allowances - employee.deductions)}
                        </p>
                        <p className="text-sm text-gray-600">{employee.position}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="minheap" className="space-y-4">
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Min Heap - Lowest Paid Employees</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Uses min heap to efficiently find bottom N lowest-paid employees with O(n log n) complexity.
                </p>
                
                <div className="flex gap-4 items-end mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Number of employees</label>
                    <Input
                      type="number"
                      value={bottomN}
                      onChange={(e) => setBottomN(parseInt(e.target.value) || 5)}
                      min="1"
                      max="20"
                      className="w-32"
                    />
                  </div>
                  <Button onClick={() => setBottomN(bottomN)}>
                    <TrendingDown className="w-4 h-4 mr-2" />
                    Get Bottom {bottomN}
                  </Button>
                </div>

                <div className="space-y-2">
                  {lowestPaidEmployees.map((employee, index) => (
                    <div key={employee.id} className="flex items-center justify-between p-3 bg-white rounded border">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline">#{index + 1}</Badge>
                        <div>
                          <p className="font-medium">{employee.name}</p>
                          <p className="text-sm text-gray-600">{employee.department}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          {formatCurrency(employee.baseSalary + employee.allowances - employee.deductions)}
                        </p>
                        <p className="text-sm text-gray-600">{employee.position}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="complexity" className="space-y-4">
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-4">Time Complexity Analysis</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium mb-2">Binary Search Tree Operations</h4>
                    <ul className="space-y-1 text-sm">
                      <li><strong>Search:</strong> {calculateComplexity('search', employees.length)}</li>
                      <li><strong>Insert:</strong> {calculateComplexity('search', employees.length)}</li>
                      <li><strong>Delete:</strong> {calculateComplexity('search', employees.length)}</li>
                      <li><strong>In-order Traversal:</strong> {calculateComplexity('traversal', employees.length)}</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium mb-2">Heap Operations</h4>
                    <ul className="space-y-1 text-sm">
                      <li><strong>Build Heap:</strong> {calculateComplexity('heap', employees.length)}</li>
                      <li><strong>Extract Max/Min:</strong> O(log n)</li>
                      <li><strong>Insert:</strong> O(log n)</li>
                      <li><strong>Get Top N:</strong> O(n log n)</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium mb-2">Performance Benefits</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• BST enables fast employee lookup vs O(n) linear search</li>
                      <li>• Heap provides efficient salary-based ranking</li>
                      <li>• Sorted traversal maintains order automatically</li>
                      <li>• Scalable for large employee databases</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium mb-2">Space Complexity</h4>
                    <ul className="space-y-1 text-sm">
                      <li><strong>BST:</strong> O(n) - One node per employee</li>
                      <li><strong>Heap:</strong> O(n) - Array-based storage</li>
                      <li><strong>Total:</strong> O(n) - Linear space usage</li>
                      <li><strong>Advantage:</strong> Efficient memory utilization</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-4 p-4 bg-blue-100 rounded border border-blue-200">
                  <h4 className="font-medium mb-2">Real-world Application</h4>
                  <p className="text-sm text-blue-800">
                    This payroll system demonstrates how non-linear data structures solve real-world problems:
                    BST for O(log n) employee searches, Max/Min heaps for efficient salary ranking, and 
                    tree traversals for sorted reports - all essential for scalable enterprise applications.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};