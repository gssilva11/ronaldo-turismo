import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  AppBar,
  Toolbar,
  Card,
  CardContent,
  IconButton
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import {
  getPackages,
  createPackage,
  updatePackage,
  deletePackage
} from '../services/api';
import { useNavigate } from 'react-router-dom';

// DATE PICKER
import dayjs from 'dayjs';
import {
  LocalizationProvider,
  DateTimePicker
} from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

const drawerWidth = 220;

function Admin() {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const fetchData = async () => {
    const data = await getPackages();
    setPackages(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // =============================
  // HANDLERS
  // =============================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.title) newErrors.title = 'Título é obrigatório';
    if (!form.destination) newErrors.destination = 'Destino é obrigatório';
    if (!form.price) newErrors.price = 'Preço é obrigatório';
    if (!form.image_url) newErrors.image_url = 'Imagem é obrigatória';
    if (!form.description) newErrors.description = 'Descrição é obrigatória';
    if (!form.start_date) newErrors.start_date = 'Data de início obrigatória';
    if (!form.end_date) newErrors.end_date = 'Data de retorno obrigatória';

    if (form.start_date && form.end_date) {
      if (new Date(form.end_date) <= new Date(form.start_date)) {
        newErrors.end_date = 'Retorno deve ser depois da saída';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    if (editingId) {
      await updatePackage(editingId, form);
    } else {
      await createPackage(form);
    }

    setForm({});
    setEditingId(null);
    setErrors({});
    fetchData();
  };

  const handleEdit = (pkg) => {
    setForm(pkg);
    setEditingId(pkg.id);
  };

  const handleDelete = async (id) => {
    await deletePackage(id);
    fetchData();
  };

  const handleLogout = () => {
    localStorage.removeItem('auth');
    navigate('/');
  };

  // =============================
  // UI
  // =============================
  return (
    <Box sx={{ display: 'flex' }}>
      {/* SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            background: '#111',
            color: '#fff'
          }
        }}
      >
        <Toolbar />
        <Box sx={{ p: 2 }}>
          <Typography variant="h6">Ronaldo Turismo</Typography>
          <Typography variant="body2" color="#aaa">
            Painel Admin
          </Typography>
        </Box>

        <Divider sx={{ background: '#333' }} />

        <List>
          <ListItem>
            <ListItemText primary="Pacotes" />
          </ListItem>
        </List>
      </Drawer>

      {/* MAIN */}
      <Box sx={{ flexGrow: 1 }}>
        {/* HEADER */}
        <AppBar
          position="static"
          elevation={0}
          sx={{
            background: '#fff',
            color: '#000',
            borderBottom: '1px solid #eee'
          }}
        >
          <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6">
              Gestão de Pacotes
            </Typography>

            <IconButton onClick={handleLogout}>
              <LogoutIcon />
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* CONTENT */}
        <Box sx={{ p: 4 }}>
          {/* FORM */}
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Paper sx={{ p: 3, mb: 4, borderRadius: 3 }}>
              <Typography variant="h6" mb={2}>
                {editingId ? 'Editar Pacote' : 'Novo Pacote'}
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    label="Título"
                    name="title"
                    fullWidth
                    required
                    error={!!errors.title}
                    helperText={errors.title}
                    value={form.title || ''}
                    onChange={handleChange}
                  />
                </Grid>

                <Grid item xs={6}>
                  <TextField
                    label="Destino"
                    name="destination"
                    fullWidth
                    required
                    error={!!errors.destination}
                    helperText={errors.destination}
                    value={form.destination || ''}
                    onChange={handleChange}
                  />
                </Grid>

                <Grid item xs={6}>
                  <TextField
                    label="Preço"
                    name="price"
                    type="number"
                    fullWidth
                    required
                    error={!!errors.price}
                    helperText={errors.price}
                    value={form.price || ''}
                    onChange={handleChange}
                  />
                </Grid>

                <Grid item xs={6}>
                  <TextField
                    label="Imagem URL"
                    name="image_url"
                    fullWidth
                    required
                    error={!!errors.image_url}
                    helperText={errors.image_url}
                    value={form.image_url || ''}
                    onChange={handleChange}
                  />
                </Grid>

                <Grid item xs={6}>
                  <DateTimePicker
                    label="Data de início"
                    value={form.start_date ? dayjs(form.start_date) : null}
                    onChange={(value) =>
                      setForm({
                        ...form,
                        start_date: value ? value.toISOString() : ''
                      })
                    }
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        error: !!errors.start_date,
                        helperText: errors.start_date
                      }
                    }}
                  />
                </Grid>

                <Grid item xs={6}>
                  <DateTimePicker
                    label="Data de retorno"
                    value={form.end_date ? dayjs(form.end_date) : null}
                    onChange={(value) =>
                      setForm({
                        ...form,
                        end_date: value ? value.toISOString() : ''
                      })
                    }
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        error: !!errors.end_date,
                        helperText: errors.end_date
                      }
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    label="Descrição"
                    name="description"
                    fullWidth
                    multiline
                    rows={3}
                    required
                    error={!!errors.description}
                    helperText={errors.description}
                    value={form.description || ''}
                    onChange={handleChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={handleSubmit}
                  >
                    {editingId ? 'Atualizar Pacote' : 'Criar Pacote'}
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </LocalizationProvider>

          {/* LISTA */}
          <Grid container spacing={3}>
            {packages.map((pkg) => (
              <Grid item xs={12} md={6} lg={4} key={pkg.id}>
                <Card sx={{ borderRadius: 3 }}>
                  <img
                    src={pkg.image_url}
                    alt={pkg.title}
                    style={{
                      width: '100%',
                      height: 160,
                      objectFit: 'cover'
                    }}
                  />

                  <CardContent>
                    <Typography variant="h6">{pkg.title}</Typography>
                    <Typography color="text.secondary">
                      {pkg.destination}
                    </Typography>

                    <Typography sx={{ mt: 1, fontWeight: 'bold' }}>
                      R$ {pkg.price}
                    </Typography>

                    <Box mt={2} display="flex" gap={1}>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleEdit(pkg)}
                      >
                        Editar
                      </Button>

                      <Button
                        size="small"
                        color="error"
                        variant="outlined"
                        onClick={() => handleDelete(pkg.id)}
                      >
                        Excluir
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

export default Admin;