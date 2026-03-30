import { useEffect, useState } from 'react';
import { Container, Grid, Typography } from '@mui/material';
import { getPackages } from '../services/api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PackageCard from '../components/PackageCard';
import PackageModal from '../components/PackageModal';

function Home() {
  const [packages, setPackages] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getPackages().then(setPackages);
  }, []);

  return (
    <>
      <Header />

      <Container sx={{ py: 5 }}>
        <Typography variant="h4" gutterBottom>
          Pacotes disponíveis
        </Typography>

        <Grid container spacing={3}>
          {packages.map((pkg) => (
            <Grid item key={pkg.id}>
              <PackageCard pkg={pkg} onClick={setSelected} />
            </Grid>
          ))}
        </Grid>
      </Container>

      <PackageModal pkg={selected} onClose={() => setSelected(null)} />

      <Footer />
    </>
  );
}

export default Home;