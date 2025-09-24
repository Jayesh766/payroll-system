import React from 'react';
import { Employee } from '../types/employee';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { generatePayslip, calculateNetSalary } from '../utils/dataStructures';
import { Download, FileText } from 'lucide-react';

interface PayslipGeneratorProps {
  employee: Employee;
  onClose: () => void;
}

export const PayslipGenerator: React.FC<PayslipGeneratorProps> = ({ employee, onClose }) => {
  const payslip = generatePayslip(employee);
  const netSalary = calculateNetSalary(employee);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const payslipContent = `
PAYROLL MANAGEMENT SYSTEM
===============================

PAYSLIP FOR ${payslip.generatedDate}

Employee Information:
- ID: ${payslip.employeeId}
- Name: ${payslip.employeeName}
- Department: ${payslip.department}
- Email: ${employee.email}
- Phone: ${employee.phone}
- Position: ${employee.position}
- Hire Date: ${employee.hireDate}

Salary Breakdown:
- Base Salary: ${formatCurrency(payslip.baseSalary)}
- Allowances: +${formatCurrency(payslip.allowances)}
- Deductions: -${formatCurrency(payslip.deductions)}
- Net Salary: ${formatCurrency(payslip.netSalary)}

Generated on: ${payslip.generatedDate}

This is a computer-generated payslip and does not require a signature.
    `;

    const blob = new Blob([payslipContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payslip_${employee.name.replace(/\s+/g, '_')}_${payslip.generatedDate}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-auto">
        <Card className="border-0 shadow-none">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-t-lg">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-6 h-6" />
                Payslip Generation
              </div>
              <Button variant="ghost" onClick={onClose} className="text-white hover:bg-blue-700">
                ✕
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6 print:space-y-4">
              {/* Header */}
              <div className="text-center border-b pb-4">
                <h1 className="text-2xl font-bold text-gray-800">PAYROLL MANAGEMENT SYSTEM</h1>
                <p className="text-gray-600">Employee Payslip</p>
                <p className="text-sm text-gray-500">Generated on: {payslip.generatedDate}</p>
              </div>

              {/* Employee Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">Employee Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Employee ID:</span>
                      <span className="font-medium">{payslip.employeeId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">{payslip.employeeName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Department:</span>
                      <span className="font-medium">{payslip.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Position:</span>
                      <span className="font-medium">{employee.position}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Hire Date:</span>
                      <span className="font-medium">{employee.hireDate}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">Contact Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium">{employee.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium">{employee.phone}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Salary Breakdown */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-gray-800">Salary Breakdown</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600">Base Salary:</span>
                      <span className="font-medium">{formatCurrency(payslip.baseSalary)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600 text-green-700">Allowances:</span>
                      <span className="font-medium text-green-700">+{formatCurrency(payslip.allowances)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600 text-red-700">Deductions:</span>
                      <span className="font-medium text-red-700">-{formatCurrency(payslip.deductions)}</span>
                    </div>
                    <div className="flex justify-between py-3 bg-blue-50 px-4 rounded font-bold text-lg">
                      <span className="text-blue-800">Net Salary:</span>
                      <span className="text-blue-800">{formatCurrency(payslip.netSalary)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="text-center text-sm text-gray-500 border-t pt-4">
                <p>This is a computer-generated payslip and does not require a signature.</p>
                <p>For any queries, please contact the HR department.</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 print:hidden">
                <Button onClick={handlePrint} className="flex-1">
                  <FileText className="w-4 h-4 mr-2" />
                  Print Payslip
                </Button>
                <Button onClick={handleDownload} variant="outline" className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};