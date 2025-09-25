import { Grid, Box, Typography } from "@mui/material";
import Footer from "../../components/Footer/Footer"
import "./mission-page.css";

export default function MissionPage() {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                minHeight: "93vh",
            }}
        >
            <Grid
                className="mission-page"
                container
                spacing={{ xs: 2, md: 3, lg: 10 }}
                columns={{ xs: 2, sm: 2, md: 12 }}
                mt={6}
                sx={{ px: { xs: 3, sm: 3, md: 6, lg: 6 }, gap: 2 }}
            >

                <Typography className="title">Our Mission at <b className="bold">LOREM</b></Typography>
                <Typography className="paragraph">
                    At Lorem, we believe every customer deserves a fair and transparent experience when choosing
                    their next car. Our mission is to make every visit and every purchase simple, safe, and worry-free.
                </Typography>
                <Typography className="paragraph">
                    In a used car market often affected by unfair practices and a lack of transparency,
                    we stand out as a trusted partner and a benchmark of integrity. Our goal is to prove
                    that professionalism and respect for the customer are not exceptions, but the standard.
                </Typography>
                <Typography className="paragraph">
                    We provide our clients with complete services, dedicated guidance,
                    and clear information, so that choosing a car becomes a confident and
                    stress-free decision. Transparency, fairness, and genuine guarantees are at the core of
                    everything we do – because you deserve to know exactly what you are buying
                </Typography>
                <Typography className="paragraph">
                    We are not perfect, but we strive every day to become better. With a passionate and capable team,
                    we work tirelessly to bring you the best options at the fairest prices.
                </Typography>
                <Typography className="paragraph"><strong>Lorem</strong> – where trust and integrity meet a true passion for cars.</Typography>
            </Grid>

            <Box sx={{ mt: "auto" }}>
                <Footer />
            </Box>
        </Box>

    );
}
