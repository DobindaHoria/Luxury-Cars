"use client"
import React, { useState } from "react";
import { Card, CardMedia, CardContent, Typography, Button, Box } from "@mui/material";
import "./CarCard.css";

type Car = {
    id: string;
    brand: string;
    model: string;
    price: string;
    pictures: string[];
    an: number;
    rulaj: string;
    cilindree: string;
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
                <Card>
                    <CardMedia
                        component="img"
                        image="https://tractionlife.com/wp-content/uploads/2015/08/2016-porsche-cayenne-gts-review-13.jpg"
                        alt={`${carData.brand} ${carData.model}` || "placeholder"}
                    />

                    <CardContent>
                        <Typography variant="h6" gutterBottom>
                            {carData.brand} {carData.model}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            <strong>An:</strong> {carData.an} <br />
                            <strong>Rulaj:</strong> {carData.rulaj} <br />
                            <strong>Cilindree:</strong> {carData.cilindree}
                        </Typography>

                        <Typography variant="subtitle1" sx={{ mt: 1, fontWeight: "bold" }}>
                            Pret Net: {carData.price} Euro
                        </Typography>

                        <Button variant="outlined" fullWidth sx={{ mt: 1 }}>
                            Detalii Masina
                        </Button>
                    </CardContent>
                </Card>
            ) : null}
        </>


    );
}
