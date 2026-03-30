import { Box, Typography, Container } from '@mui/material';

function Footer() {
  return (
    <Box sx={{ background: '#111', color: '#fff', py: 3, mt: 5 }}>
      <Container>
        <Typography variant="body2">
          © {new Date().getFullYear()} Ronaldo Turismo
        </Typography>

        <Typography variant="body2" sx={{ mt: 1, color: '#aaa' }}>
          Todos os direitos reservados
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;