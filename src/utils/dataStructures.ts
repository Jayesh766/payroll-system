import { Employee, BSTreeNode, HeapNode } from '../types/employee';

// Binary Search Tree for efficient employee lookup by ID
export class EmployeeBST {
  root: BSTreeNode | null = null;

  insert(employee: Employee): void {
    this.root = this.insertNode(this.root, employee);
  }

  private insertNode(node: BSTreeNode | null, employee: Employee): BSTreeNode {
    if (!node) {
      return { employee };
    }

    if (employee.id < node.employee.id) {
      node.left = this.insertNode(node.left, employee);
    } else if (employee.id > node.employee.id) {
      node.right = this.insertNode(node.right, employee);
    }

    return node;
  }

  search(id: number): Employee | null {
    const node = this.searchNode(this.root, id);
    return node ? node.employee : null;
  }

  private searchNode(node: BSTreeNode | null, id: number): BSTreeNode | null {
    if (!node || node.employee.id === id) {
      return node;
    }

    if (id < node.employee.id) {
      return this.searchNode(node.left, id);
    }

    return this.searchNode(node.right, id);
  }

  inorderTraversal(): Employee[] {
    const result: Employee[] = [];
    this.inorder(this.root, result);
    return result;
  }

  private inorder(node: BSTreeNode | null, result: Employee[]): void {
    if (node) {
      this.inorder(node.left, result);
      result.push(node.employee);
      this.inorder(node.right, result);
    }
  }

  delete(id: number): void {
    this.root = this.deleteNode(this.root, id);
  }

  private deleteNode(node: BSTreeNode | null, id: number): BSTreeNode | null {
    if (!node) return null;

    if (id < node.employee.id) {
      node.left = this.deleteNode(node.left, id);
    } else if (id > node.employee.id) {
      node.right = this.deleteNode(node.right, id);
    } else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;

      const minNode = this.findMin(node.right);
      node.employee = minNode.employee;
      node.right = this.deleteNode(node.right, minNode.employee.id);
    }

    return node;
  }

  private findMin(node: BSTreeNode): BSTreeNode {
    while (node.left) {
      node = node.left;
    }
    return node;
  }
}

// Max Heap for finding highest paid employees
export class SalaryMaxHeap {
  private heap: HeapNode[] = [];

  insert(employee: Employee): void {
    const netSalary = employee.baseSalary + employee.allowances - employee.deductions;
    const node: HeapNode = { employee, salary: netSalary };
    this.heap.push(node);
    this.heapifyUp(this.heap.length - 1);
  }

  private heapifyUp(index: number): void {
    const parentIndex = Math.floor((index - 1) / 2);
    
    if (parentIndex >= 0 && this.heap[parentIndex].salary < this.heap[index].salary) {
      [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
      this.heapifyUp(parentIndex);
    }
  }

  extractMax(): Employee | null {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop()!.employee;

    const max = this.heap[0].employee;
    this.heap[0] = this.heap.pop()!;
    this.heapifyDown(0);
    return max;
  }

  private heapifyDown(index: number): void {
    const leftChild = 2 * index + 1;
    const rightChild = 2 * index + 2;
    let largest = index;

    if (leftChild < this.heap.length && this.heap[leftChild].salary > this.heap[largest].salary) {
      largest = leftChild;
    }

    if (rightChild < this.heap.length && this.heap[rightChild].salary > this.heap[largest].salary) {
      largest = rightChild;
    }

    if (largest !== index) {
      [this.heap[largest], this.heap[index]] = [this.heap[index], this.heap[largest]];
      this.heapifyDown(largest);
    }
  }

  getTopN(n: number): Employee[] {
    const result: Employee[] = [];
    const tempHeap = [...this.heap];

    for (let i = 0; i < n && this.heap.length > 0; i++) {
      const employee = this.extractMax();
      if (employee) result.push(employee);
    }

    this.heap = tempHeap; // Restore original heap
    return result;
  }

  size(): number {
    return this.heap.length;
  }
}

// Min Heap for finding lowest paid employees
export class SalaryMinHeap {
  private heap: HeapNode[] = [];

  insert(employee: Employee): void {
    const netSalary = employee.baseSalary + employee.allowances - employee.deductions;
    const node: HeapNode = { employee, salary: netSalary };
    this.heap.push(node);
    this.heapifyUp(this.heap.length - 1);
  }

  private heapifyUp(index: number): void {
    const parentIndex = Math.floor((index - 1) / 2);
    
    if (parentIndex >= 0 && this.heap[parentIndex].salary > this.heap[index].salary) {
      [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
      this.heapifyUp(parentIndex);
    }
  }

  extractMin(): Employee | null {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop()!.employee;

    const min = this.heap[0].employee;
    this.heap[0] = this.heap.pop()!;
    this.heapifyDown(0);
    return min;
  }

  private heapifyDown(index: number): void {
    const leftChild = 2 * index + 1;
    const rightChild = 2 * index + 2;
    let smallest = index;

    if (leftChild < this.heap.length && this.heap[leftChild].salary < this.heap[smallest].salary) {
      smallest = leftChild;
    }

    if (rightChild < this.heap.length && this.heap[rightChild].salary < this.heap[smallest].salary) {
      smallest = rightChild;
    }

    if (smallest !== index) {
      [this.heap[smallest], this.heap[index]] = [this.heap[index], this.heap[smallest]];
      this.heapifyDown(smallest);
    }
  }

  getBottomN(n: number): Employee[] {
    const result: Employee[] = [];
    const tempHeap = [...this.heap];

    for (let i = 0; i < n && this.heap.length > 0; i++) {
      const employee = this.extractMin();
      if (employee) result.push(employee);
    }

    this.heap = tempHeap; // Restore original heap
    return result;
  }
}

// Utility functions for salary calculations
export const calculateNetSalary = (employee: Employee): number => {
  return employee.baseSalary + employee.allowances - employee.deductions;
};

export const generatePayslip = (employee: Employee) => {
  const netSalary = calculateNetSalary(employee);
  return {
    employeeId: employee.id,
    employeeName: employee.name,
    department: employee.department,
    baseSalary: employee.baseSalary,
    allowances: employee.allowances,
    deductions: employee.deductions,
    netSalary,
    generatedDate: new Date().toISOString().split('T')[0]
  };
};