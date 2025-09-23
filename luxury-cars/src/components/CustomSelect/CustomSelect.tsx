"use client"
import React, { useState } from "react";
import { FormControl, FormLabel, MenuItem, Select } from "@mui/material";
import "./CustomSelect.css";

type Item = {
    label: string;
    value: string;
};

type CustomSelectorProps = {
    arrayOfItems?: Item[];
    selectNonValue?: string;
    label?: string;
    smallText?: string;
    value?: string | number;
    onChangeValue?: any
};

export default function CustomSelector({
    arrayOfItems = [],
    selectNonValue = '',
    label = '',
    smallText = '',
    value = '',
    onChangeValue,
    ...props
}: CustomSelectorProps) {

    return (
        <FormControl fullWidth sx={{ minWidth: 120 }} className="custom-select">
            <FormLabel className="label">{label}</FormLabel>
            <small className="small-text">{smallText}</small>
            <Select
                className="select-input"
                value={value}
                onChange={(e) => onChangeValue(e.target.value)}
            >
                <MenuItem value="">{selectNonValue || ""}</MenuItem>
                {arrayOfItems?.length && (
                    arrayOfItems.map((selectItem, index: number) => (
                        <MenuItem value={selectItem.value} key={`${selectItem}-${index}`}>
                            {selectItem.label}
                        </MenuItem>
                    ))
                )}

            </Select>
        </FormControl>
    );
}
