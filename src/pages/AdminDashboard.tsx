import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
  Snackbar,
  Alert,
  Box,
  CircularProgress,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import axios from 'axios';
import { auth } from '../Components/firebase';
import { createUserWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor
api.interceptors.request.use(async (config) => {
  try {
    const user = auth.currentUser;
    console.log('Current user in interceptor:', user); // Debug log

    if (!user) {
      console.log('No user logged in'); // Debug log
      throw new Error('No user logged in');
    }

    const token = await user.getIdToken(true); // Force token refresh
    console.log('Token in interceptor:', token); // Debug log

    if (!token) {
      console.log('No token available'); // Debug log
      throw new Error('No token available');
    }

    config.headers.Authorization = `Bearer ${token}`;
    console.log('Request headers:', config.headers); // Debug log
    return config;
  } catch (error) {
    console.error('Error in request interceptor:', error);
    return Promise.reject(error);
  }
});

// Add response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token might be expired, try to refresh
      const user = auth.currentUser;
      if (user) {
        try {
          await user.getIdToken(true); // Force token refresh
          // Retry the original request
          const config = error.config;
          return api(config);
        } catch (refreshError) {
          console.error('Error refreshing token:', refreshError);
        }
      }
    }
    return Promise.reject(error);
  }
);

interface User {
  id: number;
  name: string;
  email: string;
  user_type: string;
  created_at: string;
  speciality?: string;
  clinic_adress?: string;
  description?: string;
}

const AdminDashboard: React.FC = () => {
  const theme = useTheme();
  const fullScreenDialog = useMediaQuery(theme.breakpoints.down('sm'));
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    firebase_uid: '',
    user_type: 'patient',
    specialty: '',
    clinicAddress: '',
    description: '',
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error',
  });

  // Check authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setError('Please log in to access the admin dashboard');
      } else {
        fetchUsers();
      }
    });

    return () => unsubscribe();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const user = auth.currentUser;
      
      if (!user) {
        setError('Please log in to access the admin dashboard');
        return;
      }

      // Force token refresh before making the request
      await user.getIdToken(true);
      
      const response = await api.get('/admin/users');
      console.log('Users response:', response.data); // Debug log
      setUsers(response.data);
      setError(null);
    } catch (error: any) {
      console.error('Error fetching users:', error);
      setError(error.response?.data?.message || 'Error fetching users');
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async () => {
    try {
      // Create user in Firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        newUser.email,
        'temporaryPassword123'
      );

      if (userCredential.user) {
        // Create user in database
        await api.post('/admin/users', {
          ...newUser,
          firebase_uid: userCredential.user.uid
        });

        setOpen(false);
        setNewUser({
          name: '',
          email: '',
          firebase_uid: '',
          user_type: 'patient',
          specialty: '',
          clinicAddress: '',
          description: '',
        });
        setSnackbar({
          open: true,
          message: 'User added successfully!',
          severity: 'success',
        });
        fetchUsers();
      }
    } catch (error: any) {
      console.error('Error adding user:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Error adding user',
        severity: 'error',
      });
    }
  };

  const handleUpdateUser = async () => {
    if (!editingUser) return;

    try {
      await api.put(`/admin/users/${editingUser.id}`, {
        name: editingUser.name,
        email: editingUser.email,
        user_type: editingUser.user_type,
        specialty: editingUser.speciality,
        clinicAddress: editingUser.clinic_adress,
        description: editingUser.description,
      });

      setEditingUser(null);
      setSnackbar({
        open: true,
        message: 'User updated successfully!',
        severity: 'success',
      });
      fetchUsers();
    } catch (error: any) {
      console.error('Error updating user:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Error updating user',
        severity: 'error',
      });
    }
  };

  const handleDeleteUser = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await api.delete(`/admin/users/${id}`);
      setSnackbar({
        open: true,
        message: 'User deleted successfully!',
        severity: 'success',
      });
      fetchUsers();
    } catch (error: any) {
      console.error('Error deleting user:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Error deleting user',
        severity: 'error',
      });
    }
  };

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography color="error">{error}</Typography>
        </Paper>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
            mb: 3,
          }}
        >
          <Typography variant="h4" sx={{ fontSize: { xs: '1.5rem', sm: '2.125rem' } }}>
            User Management
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setOpen(true)}
          >
            Add New User
          </Button>
        </Box>

        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table sx={{ minWidth: 620 }}>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>User Type</TableCell>
                <TableCell>Created At</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.user_type}</TableCell>
                  <TableCell>
                    {new Date(user.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => setEditingUser(user)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add User Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="md"
        fullWidth
        fullScreen={fullScreenDialog}
      >
        <DialogTitle>Add New User</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="Name"
              fullWidth
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            />
            <TextField
              select
              label="User Type"
              fullWidth
              value={newUser.user_type}
              onChange={(e) => setNewUser({ ...newUser, user_type: e.target.value })}
            >
              <MenuItem value="patient">Patient</MenuItem>
              <MenuItem value="doctor">Doctor</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </TextField>
            {newUser.user_type === 'doctor' && (
              <>
                <TextField
                  label="Specialty"
                  fullWidth
                  value={newUser.specialty}
                  onChange={(e) => setNewUser({ ...newUser, specialty: e.target.value })}
                />
                <TextField
                  label="Clinic Address"
                  fullWidth
                  value={newUser.clinicAddress}
                  onChange={(e) => setNewUser({ ...newUser, clinicAddress: e.target.value })}
                />
                <TextField
                  label="Description"
                  fullWidth
                  multiline
                  rows={4}
                  value={newUser.description}
                  onChange={(e) => setNewUser({ ...newUser, description: e.target.value })}
                />
              </>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleAddUser} variant="contained" color="primary">
            Add User
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog
        open={!!editingUser}
        onClose={() => setEditingUser(null)}
        maxWidth="md"
        fullWidth
        fullScreen={fullScreenDialog}
      >
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          {editingUser && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
              <TextField
                label="Name"
                fullWidth
                value={editingUser.name}
                onChange={(e) =>
                  setEditingUser({ ...editingUser, name: e.target.value })
                }
              />
              <TextField
                label="Email"
                type="email"
                fullWidth
                value={editingUser.email}
                onChange={(e) =>
                  setEditingUser({ ...editingUser, email: e.target.value })
                }
              />
              <TextField
                select
                label="User Type"
                fullWidth
                value={editingUser.user_type}
                onChange={(e) =>
                  setEditingUser({ ...editingUser, user_type: e.target.value })
                }
              >
                <MenuItem value="patient">Patient</MenuItem>
                <MenuItem value="doctor">Doctor</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </TextField>
              {editingUser.user_type === 'doctor' && (
                <>
                  <TextField
                    label="Specialty"
                    fullWidth
                    value={editingUser.speciality || ''}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, speciality: e.target.value })
                    }
                  />
                  <TextField
                    label="Clinic Address"
                    fullWidth
                    value={editingUser.clinic_adress || ''}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, clinic_adress: e.target.value })
                    }
                  />
                  <TextField
                    label="Description"
                    fullWidth
                    multiline
                    rows={4}
                    value={editingUser.description || ''}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, description: e.target.value })
                    }
                  />
                </>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditingUser(null)}>Cancel</Button>
          <Button onClick={handleUpdateUser} variant="contained" color="primary">
            Update User
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default AdminDashboard; 
