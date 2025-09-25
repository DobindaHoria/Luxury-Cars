"use client"
import React from "react";
import { FormControl, FormLabel, Box, TextField } from "@mui/material";
import "./CustomInput.css";

type CustomInputProps = {
    label?: string;
    value?: string | number;
    onChangeValue?: any
    mt?: number,
    type?: string
    placeholder?: string
};

export default function CustomInput({
    label = '',
    value = '',
    mt = 0,
    type="text",
    placeholder="",
    onChangeValue,
    ...props
}: CustomInputProps) {

    return (
        <Box mt={mt}>
            <FormControl fullWidth sx={{ minWidth: 120 }} className="custom-input" >
                <FormLabel className="label">{label}</FormLabel >
                <TextField
                    className="input-body"
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChangeValue(e.target.value)}
                />
            </FormControl>
        </Box>

    );
}
