import React, { useState } from 'react';
import { Employee } from '../types/employee';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface EmployeeFormProps {
  onSubmit: (employee: Employee) => void;
  editEmployee?: Employee | null;
  onCancel: () => void;
}

const departments = [
  'Engineering', 'Human Resources', 'Finance', 'Marketing', 
  'Sales', 'Operations', 'Legal', 'Customer Support'
];

export const EmployeeForm: React.FC<EmployeeFormProps> = ({ 
  onSubmit, 
  editEmployee, 
  onCancel 
}) => {
  const [formData, setFormData] = useState<Partial<Employee>>({
    id: editEmployee?.id || 0,
    name: editEmployee?.name || '',
    department: editEmployee?.department || '',
    baseSalary: editEmployee?.baseSalary || 0,
    allowances: editEmployee?.allowances || 0,
    deductions: editEmployee?.deductions || 0,
    position: editEmployee?.position || '',
    hireDate: editEmployee?.hireDate || '',
    email: editEmployee?.email || '',
    phone: editEmployee?.phone || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.department && formData.baseSalary !== undefined) {
      onSubmit(formData as Employee);
      if (!editEmployee) {
        setFormData({
          id: 0, name: '', department: '', baseSalary: 0,
          allowances: 0, deductions: 0, position: '', hireDate: '', email: '', phone: ''
        });
      }
    }
  };

  const handleInputChange = (field: keyof Employee, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>
          {editEmployee ? 'Edit Employee' : 'Add New Employee'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="id">Employee ID</Label>
              <Input
                id="id"
                type="number"
                value={formData.id}
                onChange={(e) => handleInputChange('id', parseInt(e.target.value))}
                required
                disabled={!!editEmployee}
              />
            </div>
            
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="department">Department</Label>
              <Select 
                value={formData.department} 
                onValueChange={(value) => handleInputChange('department', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="position">Position</Label>
              <Input
                id="position"
                value={formData.position}
                onChange={(e) => handleInputChange('position', e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="hireDate">Hire Date</Label>
              <Input
                id="hireDate"
                type="date"
                value={formData.hireDate}
                onChange={(e) => handleInputChange('hireDate', e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="baseSalary">Base Salary ($)</Label>
              <Input
                id="baseSalary"
                type="number"
                value={formData.baseSalary}
                onChange={(e) => handleInputChange('baseSalary', parseFloat(e.target.value))}
                required
              />
            </div>

            <div>
              <Label htmlFor="allowances">Allowances ($)</Label>
              <Input
                id="allowances"
                type="number"
                value={formData.allowances}
                onChange={(e) => handleInputChange('allowances', parseFloat(e.target.value))}
              />
            </div>

            <div>
              <Label htmlFor="deductions">Deductions ($)</Label>
              <Input
                id="deductions"
                type="number"
                value={formData.deductions}
                onChange={(e) => handleInputChange('deductions', parseFloat(e.target.value))}
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1">
              {editEmployee ? 'Update Employee' : 'Add Employee'}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};