import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  salary: number;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7210/api/employees';

  employeeList = signal<Employee[]>([]);

  employeeObj: Employee = this.createEmptyEmployee();
  isEditMode = false;

  ngOnInit(): void {
    this.getAllEmployees();
  }

  private createEmptyEmployee(): Employee {
    return {
      id: '',
      name: '',
      email: '',
      phone: '',
      salary: 0
    };
  }

  // READ (GET)
  getAllEmployees(): void {
    this.http.get<Employee[]>(`${this.apiUrl}/GetEmployee`).subscribe({
      next: (res) => this.employeeList.set(res),
      error: (err) => console.error('Error fetching employees:', err)
    });
  }

  // CREATE (POST)
  onSave(): void {
    const payload = {
      name: this.employeeObj.name,
      email: this.employeeObj.email,
      phone: this.employeeObj.phone,
      salary: Number(this.employeeObj.salary)
    };

    // Change `${this.apiUrl}` if your POST route has a custom name (e.g. /AddEmployee)
    this.http.post<Employee>(`${this.apiUrl}`, payload).subscribe({
      next: () => {
        this.resetForm();
        this.getAllEmployees();
      },
      error: (err) => console.error('Error adding employee:', err)
    });
  }

  // Populate form for Edit
  onEdit(emp: Employee): void {
    this.employeeObj = { ...emp };
    this.isEditMode = true;
  }

  // UPDATE (PUT)
  onUpdate(): void {
    const payload = {
      name: this.employeeObj.name,
      email: this.employeeObj.email,
      phone: this.employeeObj.phone,
      salary: Number(this.employeeObj.salary)
    };

    // Change route if your PUT endpoint differs (e.g. /UpdateEmployee/${this.employeeObj.id})
    this.http.put<Employee>(`${this.apiUrl}/${this.employeeObj.id}`, payload).subscribe({
      next: () => {
        this.resetForm();
        this.getAllEmployees();
      },
      error: (err) => console.error('Error updating employee:', err)
    });
  }

  // DELETE (DELETE)
  onDelete(id: string): void {
    if (!confirm('Are you sure you want to delete this employee?')) return;

    // Change route if your DELETE endpoint differs (e.g. /DeleteEmployee/${id})
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.getAllEmployees();
      },
      error: (err) => console.error('Error deleting employee:', err)
    });
  }

  resetForm(): void {
    this.employeeObj = this.createEmptyEmployee();
    this.isEditMode = false;
  }
}
