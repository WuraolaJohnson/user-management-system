import React, { useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import Checkbox from './components/Checkbox';
import DataTable from './components/DataTable';
import Form from './components/Form';

function App() {
  const [users, setUsers] = useState([
    { name: 'Micheal Jefferson', email: 'michaeljeff3455@gmail.com', role: 'Admin', active: true },
    { name: 'Adeyeye Seyifunmi', email: 'seyiyeye20@gmail.com', role: 'User', active: true },
    { name: 'Johnson Wuraola', email: 'wuraolajohnson37@gmail.com', role: 'Editor', active: false },
  ]);

  const [formData, setFormData] = useState({ name: '', email: '', role: 'User', active: true });
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddUser = () => {
    if (!formData.name || !formData.email) return;
    setUsers([...users, formData]);
    setFormData({ name: '', email: '', role: 'User', active: true });
  };

  return (
    <div className="container">
      <header className="section" style={{ textAlign: 'center', marginTop: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>
          User Management System
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your team members and roles with ease.</p>
      </header>

      <div className="grid" style={{ gridTemplateColumns: '1fr 2fr' }}>
        <aside>
          <Form title="Add New User" onSubmit={handleAddUser}>
            <Input
              label="Full Name"
              placeholder="Enter name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <Input
              label="Role"
              placeholder="e.g. Admin, User"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            />
            <Checkbox
              label="Account Active"
              checked={formData.active}
              onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
            />
            <Button style={{ width: '100%' }} onClick={handleAddUser}>
              Add User
            </Button>
          </Form>
        </aside>

        <section>
          <div className="card">
            <h2 style={{ marginBottom: '1.5rem' }}>Team Members</h2>
            <DataTable
              columns={['Name', 'Email', 'Role', 'Status']}
              data={users}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
          </div>
        </section>
      </div>


    </div>
  );
}

export default App;
