import React, { useState, useEffect } from 'react';
import { Employee, PayrollReport } from './types/employee';
import { User, LoginCredentials, AuthState } from './types/auth';
import { EmployeeBST, SalaryMaxHeap, SalaryMinHeap, calculateNetSalary } from './utils/dataStructures';
import { authenticateUser, isValidSession, getCurrentUser, storeUserSession, clearUserSession } from './utils/auth';
import { LoginPage } from './components/LoginPage';
import { EmployeeForm } from './components/EmployeeForm';
import { EmployeeList } from './components/EmployeeList';
import { PayrollReports } from './components/PayrollReports';
import { PayslipGenerator } from './components/PayslipGenerator';
import { DataStructureVisualizer } from './components/DataStructureVisualizer';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { Plus, Users, BarChart3, Database, FileText, Calculator, LogOut, User as UserIcon, Shield } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function App() {
  // Authentication state
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loginError: null
  });
  const [isLoading, setIsLoading] = useState(true);

  // Existing app state
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employeeBST, setEmployeeBST] = useState<EmployeeBST>(new EmployeeBST());
  const [maxHeap, setMaxHeap] = useState<SalaryMaxHeap>(new SalaryMaxHeap());
  const [minHeap, setMinHeap] = useState<SalaryMinHeap>(new SalaryMinHeap());
  const [showForm, setShowForm] = useState(false);
  const [editEmployee, setEditEmployee] = useState<Employee | null>(null);
  const [selectedPayslip, setSelectedPayslip] = useState<Employee | null>(null);
  const [activeTab, setActiveTab] = useState('employees');

  // Check for existing session on app load
  useEffect(() => {
    const checkSession = () => {
      if (isValidSession()) {
        const user = getCurrentUser();
        if (user) {
          setAuthState({
            isAuthenticated: true,
            user,
            loginError: null
          });
        }
      }
      setIsLoading(false);
    };

    checkSession();
  }, []);

  // Sample data for demonstration - only load when authenticated
  useEffect(() => {
    if (!authState.isAuthenticated) return;
    const sampleEmployees: Employee[] = [
      {
        id: 1001,
        name: "Alice Johnson",
        department: "Engineering",
        baseSalary: 95000,
        allowances: 12000,
        deductions: 8500,
        position: "Senior Software Engineer",
        hireDate: "2022-03-15",
        email: "alice.johnson@company.com",
        phone: "+1-555-0123"
      },
      {
        id: 1002,
        name: "Bob Smith",
        department: "Finance",
        baseSalary: 85000,
        allowances: 10000,
        deductions: 7500,
        position: "Financial Analyst",
        hireDate: "2021-07-20",
        email: "bob.smith@company.com",
        phone: "+1-555-0124"
      },
      {
        id: 1003,
        name: "Carol Davis",
        department: "Human Resources",
        baseSalary: 75000,
        allowances: 8000,
        deductions: 6000,
        position: "HR Manager",
        hireDate: "2020-01-10",
        email: "carol.davis@company.com",
        phone: "+1-555-0125"
      },
      {
        id: 1004,
        name: "David Wilson",
        department: "Marketing",
        baseSalary: 70000,
        allowances: 9000,
        deductions: 5500,
        position: "Marketing Specialist",
        hireDate: "2023-05-08",
        email: "david.wilson@company.com",
        phone: "+1-555-0126"
      },
      {
        id: 1005,
        name: "Eva Brown",
        department: "Engineering",
        baseSalary: 110000,
        allowances: 15000,
        deductions: 12000,
        position: "Lead Developer",
        hireDate: "2019-11-03",
        email: "eva.brown@company.com",
        phone: "+1-555-0127"
      },
      {
        id: 1006,
        name: "Frank Miller",
        department: "Sales",
        baseSalary: 65000,
        allowances: 11000,
        deductions: 4500,
        position: "Sales Representative",
        hireDate: "2022-09-12",
        email: "frank.miller@company.com",
        phone: "+1-555-0128"
      }
    ];

    sampleEmployees.forEach(employee => {
      addEmployeeToDataStructures(employee);
    });
    setEmployees(sampleEmployees);
  }, [authState.isAuthenticated]);

  // Authentication handlers
  const handleLogin = async (credentials: LoginCredentials) => {
    setAuthState(prev => ({ ...prev, loginError: null }));
    
    try {
      const result = await authenticateUser(credentials);
      
      if (result.success && result.user) {
        storeUserSession(result.user);
        setAuthState({
          isAuthenticated: true,
          user: result.user,
          loginError: null
        });
        toast.success(`Welcome back, ${result.user.fullName}!`);
      } else {
        setAuthState(prev => ({
          ...prev,
          loginError: result.error || 'Authentication failed'
        }));
      }
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        loginError: 'Network error. Please try again.'
      }));
    }
  };

  const handleLogout = () => {
    clearUserSession();
    setAuthState({
      isAuthenticated: false,
      user: null,
      loginError: null
    });
    
    // Reset app state
    setEmployees([]);
    setEmployeeBST(new EmployeeBST());
    setMaxHeap(new SalaryMaxHeap());
    setMinHeap(new SalaryMinHeap());
    setShowForm(false);
    setEditEmployee(null);
    setSelectedPayslip(null);
    setActiveTab('employees');
    
    toast.success('Successfully logged out');
  };

  const addEmployeeToDataStructures = (employee: Employee) => {
    employeeBST.insert(employee);
    maxHeap.insert(employee);
    minHeap.insert(employee);
  };

  const removeEmployeeFromDataStructures = (employee: Employee) => {
    employeeBST.delete(employee.id);
    // Note: For heap removal, we rebuild the heaps
    rebuildHeaps();
  };

  const rebuildHeaps = () => {
    const newMaxHeap = new SalaryMaxHeap();
    const newMinHeap = new SalaryMinHeap();
    
    employees.forEach(emp => {
      newMaxHeap.insert(emp);
      newMinHeap.insert(emp);
    });
    
    setMaxHeap(newMaxHeap);
    setMinHeap(newMinHeap);
  };

  const handleAddEmployee = (employee: Employee) => {
    const existingEmployee = employees.find(emp => emp.id === employee.id);
    
    if (existingEmployee && !editEmployee) {
      toast.error(`Employee with ID ${employee.id} already exists!`);
      return;
    }

    if (editEmployee) {
      // Update existing employee
      const updatedEmployees = employees.map(emp => 
        emp.id === employee.id ? employee : emp
      );
      setEmployees(updatedEmployees);
      
      // Rebuild data structures
      const newBST = new EmployeeBST();
      const newMaxHeap = new SalaryMaxHeap();
      const newMinHeap = new SalaryMinHeap();
      
      updatedEmployees.forEach(emp => {
        newBST.insert(emp);
        newMaxHeap.insert(emp);
        newMinHeap.insert(emp);
      });
      
      setEmployeeBST(newBST);
      setMaxHeap(newMaxHeap);
      setMinHeap(newMinHeap);
      
      toast.success(`Employee ${employee.name} updated successfully!`);
      setEditEmployee(null);
    } else {
      // Add new employee
      setEmployees(prev => [...prev, employee]);
      addEmployeeToDataStructures(employee);
      toast.success(`Employee ${employee.name} added successfully!`);
    }
    
    setShowForm(false);
  };

  const handleEditEmployee = (employee: Employee) => {
    setEditEmployee(employee);
    setShowForm(true);
  };

  const handleDeleteEmployee = (id: number) => {
    const employee = employees.find(emp => emp.id === id);
    if (!employee) return;

    const updatedEmployees = employees.filter(emp => emp.id !== id);
    setEmployees(updatedEmployees);
    
    // Rebuild data structures
    const newBST = new EmployeeBST();
    const newMaxHeap = new SalaryMaxHeap();
    const newMinHeap = new SalaryMinHeap();
    
    updatedEmployees.forEach(emp => {
      newBST.insert(emp);
      newMaxHeap.insert(emp);
      newMinHeap.insert(emp);
    });
    
    setEmployeeBST(newBST);
    setMaxHeap(newMaxHeap);
    setMinHeap(newMinHeap);
    
    toast.success(`Employee ${employee.name} deleted successfully!`);
  };

  const handleGeneratePayslip = (employee: Employee) => {
    setSelectedPayslip(employee);
  };

  const handleBSTSearch = (id: number): Employee | null => {
    return employeeBST.search(id);
  };

  const handleGetTopPaid = (n: number): Employee[] => {
    return maxHeap.getTopN(n);
  };

  const handleGetLowestPaid = (n: number): Employee[] => {
    return minHeap.getBottomN(n);
  };

  const generatePayrollReport = (): PayrollReport => {
    const totalEmployees = employees.length;
    const totalPayroll = employees.reduce((sum, emp) => sum + calculateNetSalary(emp), 0);
    const averageSalary = totalEmployees > 0 ? totalPayroll / totalEmployees : 0;
    
    const departmentMap = new Map<string, Employee[]>();
    employees.forEach(emp => {
      if (!departmentMap.has(emp.department)) {
        departmentMap.set(emp.department, []);
      }
      departmentMap.get(emp.department)!.push(emp);
    });

    const departmentStats = Array.from(departmentMap.entries()).map(([name, empList]) => ({
      name,
      employees: empList,
      averageSalary: empList.reduce((sum, emp) => sum + calculateNetSalary(emp), 0) / empList.length
    }));

    const sortedBySalary = [...employees].sort((a, b) => calculateNetSalary(b) - calculateNetSalary(a));
    
    return {
      totalEmployees,
      totalPayroll,
      averageSalary,
      highestPaid: sortedBySalary,
      lowestPaid: [...sortedBySalary].reverse(),
      departmentStats
    };
  };

  const payrollReport = generatePayrollReport();

  // Show loading spinner
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login page if not authenticated
  if (!authState.isAuthenticated) {
    return (
      <LoginPage 
        onLogin={handleLogin} 
        loginError={authState.loginError || undefined} 
      />
    );
  }

  // Main app for authenticated users
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Payroll Management System</h1>
              <p className="text-gray-600">Non-Linear Data Structures Implementation</p>
            </div>
            <div className="flex items-center gap-4">
              {/* User Profile */}
              <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-lg">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{authState.user?.fullName}</p>
                  <p className="text-xs text-gray-600">{authState.user?.role}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="" alt={authState.user?.fullName} />
                        <AvatarFallback className="bg-blue-600 text-white">
                          {authState.user?.fullName?.split(' ').map(n => n[0]).join('') || 'U'}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{authState.user?.fullName}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {authState.user?.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer">
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Shield className="mr-2 h-4 w-4" />
                      <span>Security</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer text-red-600" onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <Button 
                onClick={() => setActiveTab('visualizer')}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Database className="w-4 h-4" />
                Data Structures
              </Button>
              <Button 
                onClick={() => {
                  setShowForm(true);
                  setEditEmployee(null);
                }}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Employee
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="employees" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Employees
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="visualizer" className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              Data Structures
            </TabsTrigger>
            <TabsTrigger value="about" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              About
            </TabsTrigger>
          </TabsList>

          <TabsContent value="employees" className="space-y-6">
            <EmployeeList
              employees={employees}
              onEdit={handleEditEmployee}
              onDelete={handleDeleteEmployee}
              onGeneratePayslip={handleGeneratePayslip}
            />
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <PayrollReports report={payrollReport} employees={employees} />
          </TabsContent>

          <TabsContent value="visualizer" className="space-y-6">
            <DataStructureVisualizer
              employees={employees}
              onSearch={handleBSTSearch}
              onGetTopPaid={handleGetTopPaid}
              onGetLowestPaid={handleGetLowestPaid}
            />
          </TabsContent>

          <TabsContent value="about" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-6 h-6" />
                  About This System
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-2">Project Overview</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      This Payroll Management System demonstrates the practical application of non-linear data structures 
                      in solving real-world problems, translating C programming concepts into a modern web application.
                    </p>
                    
                    <h4 className="font-medium mb-2">Core Features:</h4>
                    <ul className="text-sm space-y-1 text-gray-600">
                      <li>• Employee record management with unique ID validation</li>
                      <li>• O(log n) employee search using Binary Search Tree</li>
                      <li>• Efficient salary ranking with Max/Min Heaps</li>
                      <li>• Automatic payslip generation</li>
                      <li>• Department-wise analytics and reporting</li>
                      <li>• Real-time performance analysis</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Data Structures Used</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50 rounded">
                        <h4 className="font-medium text-blue-800">Binary Search Tree (BST)</h4>
                        <p className="text-sm text-blue-600">
                          Employee lookup by ID with O(log n) time complexity
                        </p>
                      </div>
                      
                      <div className="p-3 bg-green-50 rounded">
                        <h4 className="font-medium text-green-800">Max Heap</h4>
                        <p className="text-sm text-green-600">
                          Finding highest-paid employees efficiently
                        </p>
                      </div>
                      
                      <div className="p-3 bg-orange-50 rounded">
                        <h4 className="font-medium text-orange-800">Min Heap</h4>
                        <p className="text-sm text-orange-600">
                          Identifying lowest-paid employees for analysis
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-2">Technical Implementation</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-3 bg-gray-50 rounded">
                      <h4 className="font-medium">Frontend</h4>
                      <p className="text-sm text-gray-600">React, TypeScript, Tailwind CSS</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded">
                      <h4 className="font-medium">Data Structures</h4>
                      <p className="text-sm text-gray-600">Custom BST, Heap implementations</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded">
                      <h4 className="font-medium">Visualization</h4>
                      <p className="text-sm text-gray-600">Charts, performance metrics</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-100 p-4 rounded border border-blue-200">
                  <h4 className="font-medium text-blue-800 mb-2">Educational Value</h4>
                  <p className="text-sm text-blue-700">
                    This system bridges theoretical computer science concepts with practical software development, 
                    demonstrating how algorithmic efficiency directly impacts user experience in enterprise applications.
                    Students can see how O(log n) search performance scales compared to linear O(n) approaches.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Modals */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <EmployeeForm
              onSubmit={handleAddEmployee}
              editEmployee={editEmployee}
              onCancel={() => {
                setShowForm(false);
                setEditEmployee(null);
              }}
            />
          </div>
        </div>
      )}

      {selectedPayslip && (
        <PayslipGenerator
          employee={selectedPayslip}
          onClose={() => setSelectedPayslip(null)}
        />
      )}
    </div>
  );
}