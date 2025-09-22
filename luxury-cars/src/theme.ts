import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        primary: {
            main: "#000000",
            light: "#fff",
            dark: "#174ea6",
            contrastText: "#fff",
        },
        secondary: {
            main: "#f50057",
            light: "#ff4081",
            dark: "#c51162",
            contrastText: "#fff",
        },
    },
    typography: {
        allVariants: {
            color: "#FFFFFF",
        },
        h1: { color: "#111111" },
        h6: { fontWeight: 700 },
        body1: { color: "#444444" },
        fontFamily: "Geist, Arial, sans-serif",
    },
});
