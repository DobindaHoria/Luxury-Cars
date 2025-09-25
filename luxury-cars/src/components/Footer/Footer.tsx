"use client"
import React from "react";
import { Grid, Typography } from "@mui/material";
import "./Footer.css";

export default function Footer() {

    return (
        <Grid
            className="footer-body"
            container
            columns={{ xs: 2, sm: 2, md: 20 }}
            justifyContent="center"
            sx={{ px: { xs: 0, sm: 3, md: 6, lg: 6 }, gap: 2 }}
        >
            <Grid size={4} sx={{ px: { xs: 3, sm: 3 } }}>
                <Typography className="title">About Us</Typography>
                <Typography className="item">Mission</Typography>
                <Typography className="item">About Us</Typography>
                <Typography className="item">Team</Typography>
                <Typography className="item">Careers</Typography>
                <Typography className="item">Data Protection</Typography>
            </Grid>

            <Grid size={4} sx={{ px: { xs: 3, sm: 3 } }}>
                <Typography className="title">Services</Typography>
                <Typography className="item">Cars with immediate delivery</Typography>
                <Typography className="item">Cars from external stock</Typography>
                <Typography className="item">Germany cars on order</Typography>
                <Typography className="item">BuyBack</Typography>
            </Grid>

            <Grid size={4} sx={{ px: { xs: 3, sm: 3 } }}>
                <Typography className="title">Advantages</Typography>
                <Typography className="item">Extended warranty</Typography>
                <Typography className="item">Free inspection</Typography>
                <Typography className="item">Free delivery</Typography>
                <Typography className="item">Financing solutions</Typography>
                <Typography className="item">Roadside assistance</Typography>
            </Grid>

            <Grid size={4} sx={{ px: { xs: 3, sm: 3 } }}>
                <Typography className="title">SC CATOANTUD SRL</Typography>
                <Typography className="item">
                    Trade Register Number: Lorem Trade register
                </Typography>
                <Typography className="item">
                    Code: Lorem Ipsum
                </Typography>
                <Typography className="item">
                    America, New York
                </Typography>
            </Grid>
        </Grid>
    );
}
