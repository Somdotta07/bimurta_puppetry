import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const BRAND_PURPLE_START = "#d952be";
const BRAND_PURPLE_END = "#794599";
const navLinkStyle = ({ isActive }) => ({
  color: "#fff",
  textDecoration: "none",
  fontWeight: isActive ? 600 : 500,
  borderBottom: isActive ? "2px solid #3b143f" : "none",
});

const Navbar = () => {
  return (
    <Box
      sx={{
        position: "relative",
        height: 150,
        backgroundColor: "#fff",
        overflow: "hidden",
      }}
    >
      {/* Curved SVG background */}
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
          d="M0,0 L0,170 Q720,250 1440,140 L1440,0 Z"
        />
      </Box>

      {/* Content */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          // height: "100%",
          px: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Box component={NavLink} to="/">
          <Box component="img" src={logo} alt="Logo" sx={{ height: 70, width: 60, py: 0.5 }} />
        </Box>

        {/* Navigation */}
        <Box sx={{ display: "flex", gap: 3 }}>
          <Button component={NavLink} to="/" sx={navLinkStyle}>
            Home
          </Button>
          <Button component={NavLink} to="/about" sx={navLinkStyle}>
            About
          </Button>
          <Button component={NavLink} to="/contact" sx={navLinkStyle}>
            Contact
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Navbar;
