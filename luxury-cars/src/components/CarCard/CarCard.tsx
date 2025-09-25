"use client"
import React, { useState } from "react";
import { Card, CardMedia, CardContent, Typography, Button, Box } from "@mui/material";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import SpeedIcon from '@mui/icons-material/Speed';
import BackpackIcon from '@mui/icons-material/Backpack';
import "./CarCard.css";

type Car = {
    id: string;
    brand: string;
    model: string;
    price: string;
    pictures: string[];
    year: number;
    mileage: string;
    engine_power: string;
    normaEuro: string;
    tractiune: string;
    transmisie: string;
    combustibil: string;
    putere: string;
    caroserie: string;
};

type CarCardProps = {
    carData?: Car;
    key?: number
};

export default function CarCard({
    carData,
    key,
    ...props
}: CarCardProps) {

    return (
        <>
            {carData ? (
                <Card className="car-card">
                    <CardMedia
                        component="img"
                        image="https://tractionlife.com/wp-content/uploads/2015/08/2016-porsche-cayenne-gts-review-13.jpg"
                        alt={`${carData.brand} ${carData.model}` || "placeholder"}
                    />

                    <CardContent>

                        <Typography className="card-title">
                            {carData.brand} {carData.model}
                        </Typography>


                        <Box display="flex" alignItems="center" justifyContent="space-between">
                            <Box display="flex" alignItems="center" gap={1}>
                                <CalendarMonthIcon fontSize="small" />
                                <label>Year:</label>
                            </Box>
                            <span>{carData.year}</span>
                        </Box>
                        <Box display="flex" alignItems="center" justifyContent="space-between">
                            <Box display="flex" alignItems="center" gap={1}>
                                <SpeedIcon fontSize="small" />
                                <label>Mileage:</label>
                            </Box>
                            <span>{carData.mileage}</span>
                        </Box>
                        <Box display="flex" alignItems="center" justifyContent="space-between">
                            <Box display="flex" alignItems="center" gap={1}>
                                <BackpackIcon fontSize="small" />
                                <label>Engine:</label>
                            </Box>
                            <span>{carData.year}</span>
                        </Box>

                        <hr className="card-break-line" />

                        <Typography className="card-price">
                            Pret Net: {carData.price} Euro
                        </Typography>

                        <Button variant="contained" fullWidth sx={{ mt: 1 }} className="card-btn">
                            Car Detail
                        </Button>
                    </CardContent>
                </Card>
            ) : null}
        </>


    );
}
