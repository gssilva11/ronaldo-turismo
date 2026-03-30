import {
  Dialog,
  DialogContent,
  Typography,
  Button,
  Box
} from '@mui/material';

function PackageModal({ pkg, onClose }) {
  if (!pkg) return null;

  const start = new Date(pkg.start_date);
  const end = new Date(pkg.end_date);

  const diff = (end - start) / (1000 * 60 * 60 * 24);

  const duration = diff < 1 ? 'Bate e volta' : `${Math.ceil(diff)} dia(s)`;

  const formatDate = (d) => new Date(d).toLocaleString('pt-BR');

  const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(
    `Olá! Tenho interesse no pacote ${pkg.title}`
  )}`;

  return (
    <Dialog open={!!pkg} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogContent>
        <img
          src={pkg.image_url}
          style={{ width: '100%', borderRadius: 10 }}
        />

        <Typography variant="h5" sx={{ mt: 2 }}>
          {pkg.title}
        </Typography>

        <Typography color="text.secondary">
          {pkg.destination}
        </Typography>

        <Typography sx={{ mt: 2 }}>
          {pkg.description}
        </Typography>

        <Box sx={{ mt: 2 }}>
          <Typography>Saída: {formatDate(pkg.start_date)}</Typography>
          <Typography>Retorno: {formatDate(pkg.end_date)}</Typography>
          <Typography>Duração: {duration}</Typography>
        </Box>

        <Typography variant="h6" sx={{ mt: 2 }}>
          R$ {pkg.price}
        </Typography>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2, background: '#25D366' }}
          href={whatsappUrl}
          target="_blank"
        >
          Falar no WhatsApp
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default PackageModal;