export interface Employee {
  id: number;
  name: string;
  department: string;
  baseSalary: number;
  allowances: number;
  deductions: number;
  position: string;
  hireDate: string;
  email: string;
  phone: string;
  netSalary?: number;
}

export interface Department {
  name: string;
  employees: Employee[];
  averageSalary: number;
}

export interface PayrollReport {
  totalEmployees: number;
  totalPayroll: number;
  averageSalary: number;
  highestPaid: Employee[];
  lowestPaid: Employee[];
  departmentStats: Department[];
}

export interface BSTreeNode {
  employee: Employee;
  left?: BSTreeNode;
  right?: BSTreeNode;
}

export interface HeapNode {
  employee: Employee;
  salary: number;
}