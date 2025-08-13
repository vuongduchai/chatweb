import React, { useEffect, useState, useContext } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, Typography, Box, Container } from '@mui/material';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const { user } = useContext(AuthContext);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setUsers(res.data.map((u, index) => ({ id: u._id, ...u })));
    } catch (err) {
      console.error('Failed to fetch users');
    }
  };

  const toggleBan = async (id, isBanned) => {
    try {
      await api.put(`/users/${isBanned ? 'unban' : 'ban'}/${id}`, {}, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      fetchUsers();
    } catch (err) {
      console.error('Failed to update user');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const columns = [
    { field: 'username', headerName: 'Username', flex: 1 },
    { field: 'email', headerName: 'Email', flex: 1.5 },
    { field: 'role', headerName: 'Role', width: 120 },
    {
      field: 'isBanned',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (params.row.isBanned ? 'Banned' : 'Active'),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 180,
      renderCell: (params) => (
        <Button
          variant="contained"
          color={params.row.isBanned ? 'success' : 'error'}
          onClick={() => toggleBan(params.row.id, params.row.isBanned)}
        >
          {params.row.isBanned ? 'Unban' : 'Ban'}
        </Button>
      ),
    },
  ];

  return (
    <Container>
      <Box mt={4}>
        <Typography variant="h5" gutterBottom>Manage Users</Typography>
        <div style={{ height: 500, width: '100%' }}>
          <DataGrid rows={users} columns={columns} pageSize={10} />
        </div>
      </Box>
    </Container>
  );
};

export default UserTable;