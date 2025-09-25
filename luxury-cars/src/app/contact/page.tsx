"use client"
import { Grid, Box, Typography } from "@mui/material";
import Footer from "../../components/Footer/Footer";
import GoogleMapReact from 'google-map-react';
import { GoogleMap, StreetViewPanorama, useJsApiLoader } from '@react-google-maps/api';
import "./contact-page.css";

const containerStyle = {
    width: '100%',
    height: '400px'
};

const center = { lat: 40.7530, lng: -73.9855 };

const defaultProps = {
    center: center,
    zoom: 11
};

export default function ContactPage() {
    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: "AIzaSyC5hNtcKoOJm2tWtil1svflfd8BsGcFHSI"
    });

    if (!isLoaded) {
        return <div style={{ height: '400px' }}>Loading Map...</div>;
    }

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                minHeight: "93vh",
            }}
            className="contact-page"
        >
            <Box className="contact-banner">
                <Typography className="contact-banner-title">
                    Contact
                </Typography>
            </Box>

            <Grid
                className="contact-page-map-grid"
                container
                spacing={{ xs: 2, md: 3, lg: 10 }}
                columns={{ xs: 2, sm: 2, md: 12 }}
                mt={6}
                sx={{ px: { xs: 3, sm: 3, md: 6, lg: 6 }, gap: 2 }}
            >
                <Grid size={6} className="contact-page-map-grid-left">
                    <Typography className="title">
                        Showroom Times Square
                    </Typography>
                    <ul>
                        <li>Street Times Square nr lorem</li>
                        <li>+40 07334003021231</li>
                        <li>sales@lorem.impus</li>
                    </ul>
                </Grid>
                <Grid size={6}>
                    <div style={{ height: '400px', width: '100%' }}>
                        <GoogleMapReact
                            bootstrapURLKeys={{ key: "AIzaSyC5hNtcKoOJm2tWtil1svflfd8BsGcFHSI" }}
                            defaultCenter={defaultProps.center}
                            defaultZoom={defaultProps.zoom}
                        />
                    </div>
                </Grid>
            </Grid>

            <Grid
                className="contact-page-map-grid"
                container
                spacing={{ xs: 2, md: 3, lg: 10 }}
                columns={{ xs: 2, sm: 2, md: 12 }}
                mt={6}
                sx={{ px: { xs: 3, sm: 3, md: 6, lg: 6 }, gap: 2 }}
            >
                <Box style={{ width: '100%', height: '400px' }}>
                    <GoogleMap
                        mapContainerStyle={containerStyle}
                        center={center}
                        zoom={15}
                    >
                        <StreetViewPanorama
                            options={{
                                position: center,
                                pov: { heading: 190, pitch: 0 },
                                zoom: 1,
                                visible: true
                            }}
                        />
                    </GoogleMap>
                </Box>
            </Grid>

            <Box sx={{ mt: "auto" }}>
                <Footer />
            </Box>
        </Box>
    );
}
