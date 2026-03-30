import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === 'admin@ronaldo.com' && password === '123456') {
      localStorage.setItem('auth', 'true');
      navigate('/admin');
    } else {
      alert('Credenciais inválidas');
    }
  };

  return (
    <Box sx={styles.container}>
      <Paper sx={styles.card}>
        <Typography variant="h5" mb={2}>
          Painel Administrativo
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            fullWidth
            type="password"
            label="Senha"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button fullWidth variant="contained" sx={{ mt: 2 }} type="submit">
            Entrar
          </Button>
        </form>
      </Paper>
    </Box>
  );
}

const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f5f5f5',
  },
  card: {
    padding: 4,
    width: 350,
  },
};

export default Login;