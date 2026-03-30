import { Card, CardMedia, CardContent, Typography, CardActionArea } from '@mui/material';

function PackageCard({ pkg, onClick }) {
  return (
    <Card sx={{ width: 300, borderRadius: 3 }}>
      <CardActionArea onClick={() => onClick(pkg)}>
        <CardMedia
          component="img"
          height="180"
          image={pkg.image_url}
          alt={pkg.title}
        />

        <CardContent>
          <Typography variant="h6">{pkg.title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {pkg.destination}
          </Typography>

          <Typography variant="subtitle1" sx={{ mt: 1, fontWeight: 'bold', color: 'green' }}>
            R$ {pkg.price}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default PackageCard;