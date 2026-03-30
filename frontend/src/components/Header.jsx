import { AppBar, Toolbar, Typography, Container } from '@mui/material';

function Header() {
  return (
    <AppBar position="static" elevation={1} sx={{ background: '#fff', color: '#000' }}>
      <Container>
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Ronaldo Turismo
          </Typography>

          <Typography variant="body2" sx={{ color: '#666' }}>
            Descubra destinos, crie memórias.
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;