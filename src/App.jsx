import React, { useState } from 'react';
import EmployeeCard from './EmployeeCard';
import './App.css';

function App() {
  // State for employee list
  const [employees, setEmployees] = useState([]);

  // State for form inputs
  const [formData, setFormData] = useState({ name: '', role: '', photo: '' });

  // Update form data on input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add employee on form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.role.trim()) {
      alert('Name and Role cannot be empty!');
      return;
    }
    setEmployees([...employees, formData]);
    setFormData({ name: '', role: '', photo: '' }); // Reset form
  };

  // Delete employee by index
  const deleteEmployee = (index) => {
    setEmployees(employees.filter((_, i) => i !== index));
  };

  return (
    <div className='main'>
      <nav>Employee Directory</nav>
      <div className="container">

        {/* Total Employees Counter */}
        <div className="counter">Total Employees: {employees.length}</div>

        {/* Form to add new employee */}
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Employee Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            name="role"
            placeholder="Employee Role"
            value={formData.role}
            onChange={handleChange}
          />
          <input
            name="photo"
            placeholder="Image URL"
            value={formData.photo}
            onChange={handleChange}
          />
          <button type="submit">Add Employee</button>
        </form>

        {/* Employee Cards Grid */}
        <div className="employee-grid">
          {employees.map((emp, index) => (
            <EmployeeCard
              key={index}
              name={emp.name}
              role={emp.role}
              photo={emp.photo}
              onDelete={() => deleteEmployee(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
