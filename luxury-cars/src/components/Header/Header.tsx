import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Box, IconButton, Drawer, List, ListItem, ListItemText, ListItemButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [drawerOpen, setDrawerOpen] = useState(false);

    const toggleDrawer = (open: boolean) => () => {
        setDrawerOpen(open);
    };

    const links = [
        { href: "/", label: "Home" },
        { href: "/cars", label: "Cars" },
        { href: "/mission", label: "Our Mission" },
        { href: "/contact", label: "Contact" },
        { href: "/login", label: "Login" },
    ];

    return (
        <>
            <AppBar position="static" color="primary">
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        Horia's Dealer
                    </Typography>

                    <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
                        {links.map((link) => (
                            <Link key={link.href} href={link.href} passHref>
                                <Button sx={{ color: "primary.light" }}>{link.label}</Button>
                            </Link>
                        ))}
                    </Box>

                    <IconButton
                        color="inherit"
                        edge="start"
                        sx={{ display: { xs: "flex", md: "none" } }}
                        onClick={toggleDrawer(true)}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
                <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
                    <List>
                        {links.map((link) => (
                            <ListItem key={link.href} disablePadding>
                                <ListItemButton component={Link} href={link.href}>
                                    <ListItemText primary={link.label} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </>
    );
}
