import {
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo.png";

const BRAND_PURPLE_START = "#d952be";
const BRAND_PURPLE_END = "#794599";

const navLinkStyle = ({ isActive }) => ({
  color: "#fff",
  textDecoration: "none",
  fontWeight: isActive ? 600 : 500,
  borderBottom: isActive ? "2px solid #3b143f" : "none",
  borderRadius: 0,
});

const mobileLinkStyle = ({ isActive }) => ({
  color: "#3b143f",
  textDecoration: "none",
  fontWeight: isActive ? 700 : 500,
  width: "100%",
  borderRadius: 8,
  backgroundColor: isActive ? "#f3e8f7" : "transparent",
});

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <Box
      sx={{
        position: "relative",
        height: 170,
        backgroundColor: "#fff",
        overflow: "hidden",
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "95%",
        }}
      >
        <defs>
          <linearGradient id="headerPurple" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={BRAND_PURPLE_START} />
            <stop offset="100%" stopColor={BRAND_PURPLE_END} />
          </linearGradient>
        </defs>

        <path
          fill="url(#headerPurple)"
          d="M0,0 L0,160 Q720,240 1440,140 L1440,0 Z"
        />
      </Box>

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          px: { xs: 2, sm: 3, md: 4 },
          // height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box component={NavLink} to="/" sx={{ display: "inline-flex" }}>
          <Box
            component="img"
            src={logo}
            alt="Logo"
            sx={{
              height: { xs: 54, md: 70 },
              width: { xs: 48, md: 60 },
              py: 0.5,
            }}
          />
        </Box>

        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 3,
            alignItems: "center",
          }}
        >
          {menuItems.map((item) => (
            <Button
              key={item.path}
              component={NavLink}
              to={item.path}
              sx={navLinkStyle}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        <IconButton
          onClick={() => setOpen(true)}
          sx={{
            display: { xs: "flex", md: "none" },
            color: "#fff",
            fontSize: "1.8rem",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          ☰
        </IconButton>
      </Box>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 240, p: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mb: 1,
            }}
          >
            <IconButton
              onClick={() => setOpen(false)}
              sx={{
                color: "#3b143f",
                fontSize: "1.6rem",
                lineHeight: 1,
              }}
            >
              ✕
            </IconButton>
          </Box>

          <List sx={{ p: 0 }}>
            {menuItems.map((item) => (
              <ListItemButton
                key={item.path}
                component={NavLink}
                to={item.path}
                onClick={() => setOpen(false)}
                sx={mobileLinkStyle}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
};

export default Navbar;