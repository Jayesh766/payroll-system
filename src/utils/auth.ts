import { User, LoginCredentials } from '../types/auth';

// Mock user database for demonstration
const mockUsers: Record<string, { password: string; user: Omit<User, 'loginTime'> }> = {
  'hr_admin': {
    password: 'admin123',
    user: {
      id: 'u001',
      username: 'hr_admin',
      role: 'HR Manager',
      fullName: 'Sarah Connor',
      email: 'sarah.connor@company.com',
      department: 'Human Resources'
    }
  },
  'finance': {
    password: 'finance123',
    user: {
      id: 'u002',
      username: 'finance',
      role: 'Finance Head',
      fullName: 'John Smith',
      email: 'john.smith@company.com',
      department: 'Finance'
    }
  },
  'admin': {
    password: 'admin123',
    user: {
      id: 'u003',
      username: 'admin',
      role: 'System Administrator',
      fullName: 'Alex Johnson',
      email: 'alex.johnson@company.com',
      department: 'IT'
    }
  }
};

export const authenticateUser = (credentials: LoginCredentials): Promise<{ success: boolean; user?: User; error?: string }> => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      const userRecord = mockUsers[credentials.username];
      
      if (!userRecord) {
        resolve({ success: false, error: 'Invalid username or password' });
        return;
      }
      
      if (userRecord.password !== credentials.password) {
        resolve({ success: false, error: 'Invalid username or password' });
        return;
      }
      
      const user: User = {
        ...userRecord.user,
        loginTime: new Date().toISOString()
      };
      
      resolve({ success: true, user });
    }, 1000); // 1 second delay to simulate authentication
  });
};

export const logoutUser = (): void => {
  // In a real app, this would clear tokens, call logout API, etc.
  localStorage.removeItem('authToken');
  localStorage.removeItem('userData');
};

export const isValidSession = (): boolean => {
  // Simple session validation - in real app would validate JWT token
  const token = localStorage.getItem('authToken');
  const userData = localStorage.getItem('userData');
  return !!(token && userData);
};

export const getCurrentUser = (): User | null => {
  const userData = localStorage.getItem('userData');
  if (userData) {
    try {
      return JSON.parse(userData) as User;
    } catch {
      return null;
    }
  }
  return null;
};

export const storeUserSession = (user: User): void => {
  localStorage.setItem('authToken', 'mock-jwt-token-' + user.id);
  localStorage.setItem('userData', JSON.stringify(user));
};

export const clearUserSession = (): void => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userData');
};