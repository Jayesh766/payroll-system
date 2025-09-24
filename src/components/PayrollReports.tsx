import React from 'react';
import { Employee, PayrollReport } from '../types/employee';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Users, DollarSign } from 'lucide-react';

interface PayrollReportsProps {
  report: PayrollReport;
  employees: Employee[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF7C7C'];

export const PayrollReports: React.FC<PayrollReportsProps> = ({ report, employees }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const departmentChartData = report.departmentStats.map(dept => ({
    name: dept.name,
    employees: dept.employees.length,
    avgSalary: dept.averageSalary,
    totalSalary: dept.employees.reduce((sum, emp) => sum + (emp.baseSalary + emp.allowances - emp.deductions), 0)
  }));

  const salaryDistribution = employees.map(emp => ({
    name: emp.name,
    salary: emp.baseSalary + emp.allowances - emp.deductions,
    department: emp.department
  })).sort((a, b) => b.salary - a.salary);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Total Employees</p>
                <p className="text-2xl">{report.totalEmployees}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Total Payroll</p>
                <p className="text-2xl">{formatCurrency(report.totalPayroll)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Average Salary</p>
                <p className="text-2xl">{formatCurrency(report.averageSalary)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingDown className="h-8 w-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Departments</p>
                <p className="text-2xl">{report.departmentStats.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Department-wise Employee Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={departmentChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, employees }) => `${name}: ${employees}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="employees"
                >
                  {departmentChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Average Salary by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis tickFormatter={(value) => `$${(value/1000).toFixed(0)}k`} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Bar dataKey="avgSalary" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top and Bottom Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Top 5 Highest Paid Employees
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {report.highestPaid.slice(0, 5).map((employee, index) => (
                <div key={employee.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-sm">
                      #{index + 1}
                    </div>
                    <div>
                      <p>{employee.name}</p>
                      <p className="text-sm text-muted-foreground">{employee.department}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p>{formatCurrency(employee.baseSalary + employee.allowances - employee.deductions)}</p>
                    <Badge variant="secondary">{employee.position}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-orange-600" />
              Bottom 5 Paid Employees
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {report.lowestPaid.slice(0, 5).map((employee, index) => (
                <div key={employee.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-100 text-orange-800 rounded-full flex items-center justify-center text-sm">
                      #{index + 1}
                    </div>
                    <div>
                      <p>{employee.name}</p>
                      <p className="text-sm text-muted-foreground">{employee.department}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p>{formatCurrency(employee.baseSalary + employee.allowances - employee.deductions)}</p>
                    <Badge variant="secondary">{employee.position}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Department Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Department Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {report.departmentStats.map((dept) => (
              <div key={dept.name} className="p-4 border rounded-lg">
                <h3 className="font-semibold">{dept.name}</h3>
                <div className="mt-2 space-y-1">
                  <p className="text-sm">Employees: <span className="font-medium">{dept.employees.length}</span></p>
                  <p className="text-sm">Average Salary: <span className="font-medium">{formatCurrency(dept.averageSalary)}</span></p>
                  <p className="text-sm">Total Payroll: <span className="font-medium">
                    {formatCurrency(dept.employees.reduce((sum, emp) => 
                      sum + (emp.baseSalary + emp.allowances - emp.deductions), 0))}
                  </span></p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};