import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Lock, Building2, Shield, Users, BarChart3 } from 'lucide-react';

interface LoginPageProps {
  onLogin: (credentials: { username: string; password: string }) => void;
  loginError?: string;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, loginError }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(credentials);
  };

  const handleInputChange = (field: 'username' | 'password', value: string) => {
    setCredentials(prev => ({ ...prev, [field]: value }));
  };

  // Demo credentials for easy access
  const demoCredentials = [
    { role: 'HR Manager', username: 'hr_admin', password: 'admin123' },
    { role: 'Finance Head', username: 'finance', password: 'finance123' },
    { role: 'System Admin', username: 'admin', password: 'admin123' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Branding & Info */}
        <div className="space-y-8">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">PayrollTech</h1>
                <p className="text-gray-600">Enterprise Payroll Management</p>
              </div>
            </div>
            
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to Your
              <span className="block text-blue-600">Payroll Management System</span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8">
              Powered by advanced non-linear data structures for optimal performance and scalability.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Employee Management</h3>
              <p className="text-sm text-gray-600">O(log n) search with BST</p>
            </div>
            
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Salary Analytics</h3>
              <p className="text-sm text-gray-600">Heap-based ranking</p>
            </div>
            
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Secure Access</h3>
              <p className="text-sm text-gray-600">Role-based security</p>
            </div>
          </div>

          {/* Demo Credentials */}
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Demo Credentials
            </h3>
            <div className="space-y-2">
              {demoCredentials.map((cred, index) => (
                <div key={index} className="flex justify-between items-center text-sm">
                  <span className="font-medium text-blue-800">{cred.role}:</span>
                  <span className="text-blue-600 font-mono">
                    {cred.username} / {cred.password}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full max-w-md mx-auto">
          <Card className="shadow-2xl border-0">
            <CardHeader className="space-y-1 pb-6">
              <CardTitle className="text-2xl text-center">Sign In</CardTitle>
              <p className="text-center text-gray-600">
                Access your payroll management dashboard
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {loginError && (
                  <Alert className="border-red-200 bg-red-50">
                    <AlertDescription className="text-red-700">
                      {loginError}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    type="text"
                    value={credentials.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    placeholder="Enter your username"
                    required
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={credentials.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="h-12"
                  />
                </div>

                <Button type="submit" className="w-full h-12 text-lg">
                  <Lock className="w-4 h-4 mr-2" />
                  Sign In
                </Button>

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Secure access to enterprise payroll data
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Quick Login Buttons */}
          <div className="mt-6 space-y-2">
            <p className="text-center text-sm text-gray-600 mb-3">Quick Login (Demo)</p>
            {demoCredentials.map((cred, index) => (
              <Button
                key={index}
                variant="outline"
                className="w-full"
                onClick={() => setCredentials({ username: cred.username, password: cred.password })}
              >
                Login as {cred.role}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};