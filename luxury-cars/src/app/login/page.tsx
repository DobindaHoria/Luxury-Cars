import { Grid, TextField, Button, Typography, Box } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import BuildIcon from "@mui/icons-material/Build";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import EuroIcon from "@mui/icons-material/Euro";
import CustomInput from '../../components/CustomInput/CustomInput'
import Footer from "../../components/Footer/Footer"
import "./login-page.css";

export default function LoginPage() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "93vh",
      }}
    >
      <Grid
        className="login-page"
        container
        spacing={{ xs: 2, md: 3, lg: 10 }}
        columns={{ xs: 2, sm: 2, md: 12 }}
        mt={6}
        justifyContent="center"
        sx={{ px: { xs: 0, sm: 3, md: 6, lg: 6 }, gap: 2 }}
      >
        <Grid size={6} sx={{ px: { xs: 3, sm: 3 } }}>
          <Typography className="login-panel-title">
            I have an <strong style={{ color: "#ff6f61" }}>account</strong>
          </Typography>


          <CustomInput label="EMAIL ADDRESS" mt={6} placeholder="Email Address" />
          <CustomInput label="PASSWORD" placeholder="******" type="password" mt={4} />


          <Grid container justifyContent="flex-end">
            <Button variant="contained" className="authenticate-btn">
              Authenticate
            </Button>
          </Grid>
        </Grid>

        <Grid
          container
          size={6}
          rowSpacing={1}
          columnSpacing={{ xs: 1, sm: 2, md: 2 }}
          px={6}
        >
          <Grid size={6}>
            <Box display="flex" flexDirection="column" alignItems="flex-start" gap={1}>
              <PersonIcon color="warning" className="icon-promo-card" />
              <Typography className="title-promo-card">
                Extended Warranty
              </Typography>
              <Typography  >
                Choose the protection you need.
              </Typography>
            </Box>
          </Grid>

          <Grid size={6}>
            <Box display="flex" flexDirection="column" alignItems="flex-start" gap={1}>
              <BuildIcon color="warning" className="icon-promo-card" />
              <Typography className="title-promo-card">Free Review</Typography>
              <Typography  >
                You're ready to go.
              </Typography>
            </Box>
          </Grid>

          <Grid size={6}>
            <Box display="flex" flexDirection="column" alignItems="flex-start" gap={1}>
              <LocalShippingIcon color="warning" className="icon-promo-card" />
              <Typography className="title-promo-card">Delivery nationwide</Typography>
              <Typography  >
                Anywhere, directly to your home.
              </Typography>
            </Box>
          </Grid>

          <Grid size={6}>
            <Box display="flex" flexDirection="column" alignItems="flex-start" gap={1}>
              <EuroIcon color="warning" className="icon-promo-card" />
              <Typography className="title-promo-card">Financing solutions</Typography>
              <Typography  >
                Quick financial benefits.
              </Typography>
            </Box>
          </Grid>
        </Grid>

      </Grid>
      <Box sx={{ mt: "auto" }}>
        <Footer />
      </Box>
    </Box>

  );
}
