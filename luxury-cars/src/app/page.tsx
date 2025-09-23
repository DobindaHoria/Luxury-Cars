import Image from "next/image";
import styles from "./page.module.css";
import { Card, CardMedia, CardContent, Typography, Button, Grid, Box } from "@mui/material";
import { cars } from "../mocks/cars";
import FilterModal from "../components/FilterModel/FilterModel"

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Box
          sx={{
            width: "100%",
            height: "350px",
            backgroundImage: `url("/car-banner2.jpg")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: { xs: "center", md: "flex-start" },
            px: { xs: 2, md: 4 },
            color: "#fff",
          }}
        >
          <FilterModal />
        </Box>


        <h2 className={styles.subtitle}>Recently added <b>vehicles</b></h2>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 2, sm: 12, md: 12 }}>
          {cars.map((car, index) => (
            <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
              <Card
                key={index}
              >
                <CardMedia
                  component="img"
                  image={
                    car.pictures.length > 0
                      ? car.pictures[0]
                      : "https://tractionlife.com/wp-content/uploads/2015/08/2016-porsche-cayenne-gts-review-13.jpg"
                  }
                  alt={car.pictures.length > 0 ? `${car.brand} ${car.model}` : "placeholder"}
                />

                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {car.brand} {car.model}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    <strong>An:</strong> {car.an} <br />
                    <strong>Rulaj:</strong> {car.rulaj} <br />
                    <strong>Cilindree:</strong> {car.cilindree}
                  </Typography>

                  <Typography variant="subtitle1" sx={{ mt: 1, fontWeight: "bold" }}>
                    Pret Net: {car.price} Euro
                  </Typography>

                  <Button variant="outlined" fullWidth sx={{ mt: 1 }}>
                    Detalii Masina
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

      </main>

      <footer className={styles.footer}>
        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image aria-hidden src="/file.svg" alt="File icon" width={16} height={16} />
          Learn
        </a>
        <a
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image aria-hidden src="/window.svg" alt="Window icon" width={16} height={16} />
          Examples
        </a>
        <a
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image aria-hidden src="/globe.svg" alt="Globe icon" width={16} height={16} />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
