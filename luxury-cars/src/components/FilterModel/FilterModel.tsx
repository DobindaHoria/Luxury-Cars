"use client"
import React, { useState, useCallback } from "react";
import { Box, FormControl, FormLabel, MenuItem, Select, Button } from "@mui/material";
import CustomSelect from '../CustomSelect/CustomSelect'
import { carBrands } from "../../mocks/brands"
import { carModels } from "../../mocks/models"
import "./FilterModel.css";

export default function FilterModal() {

    const [modalBody, setModalBody] = useState({ brand: '', model: '' })


    const onFilterCar = useCallback(()=> {
        console.log('modalBody', modalBody)
    }, [modalBody])

    return (
        <Box
            sx={{
                bgcolor: "#ffffff",
                borderRadius: 2,
                p: 3,
                display: "flex",
                gap: 2,
                alignItems: "flex-start",
                flexDirection: { xs: "column", md: "row" },
                minWidth: { xs: "100%", md: 620 },
                boxShadow: 3,
            }}
        >
            <CustomSelect
                arrayOfItems={carBrands}
                label="Brand"
                selectNonValue="Any brand"
                smallText="The desired brand."
                value={modalBody.brand}
                onChangeValue={(value: string) => setModalBody({...modalBody, brand: value})}
            />

            <CustomSelect
                arrayOfItems={carModels}
                label="Model"
                selectNonValue="Any model"
                smallText="The desired model."
                value={modalBody.model}
                onChangeValue={(value: string) => setModalBody({...modalBody, model: value})}
            />

            <Button
                className="search-btn"
                variant="contained"
                sx={{
                    p: 3,
                }}
                onClick={()=> onFilterCar()}
            >
                Search
            </Button>
        </Box>
    );
}
