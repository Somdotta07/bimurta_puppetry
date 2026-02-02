import { Box, Typography, Grid } from "@mui/material";
const BRAND_COLOR = "#5A2A2A";
const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#f7f5f4",
        borderTop: `3px solid ${BRAND_COLOR}`,
        py: 4,
        px: { xs: 2, md: 6 },
        mt: "auto",
      }}
    >
      <Grid container spacing={3} alignItems="flex-start">
        {/* Left: Organisation */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 600, color: BRAND_COLOR, mb: 1 }}
          >
            Bimurta Puppetry Charitable Trust
          </Typography>

          <Typography variant="body2" color="text.secondary">
            D1/2 R. K. Puram, Missionpally
            <br />
            Sonarpur, Kolkata – 700150
            <br />
            West Bengal, India
          </Typography>
        </Grid>

        {/* Center: Contact */}
        <Grid
          item
          xs={12}
          md={4}
          sx={{ textAlign: { xs: "left", md: "center" } }}
        >
          <Typography variant="body2" color="text.secondary">
            contact@bimurta.org
          </Typography>
          <Typography variant="body2" color="text.secondary">
            (+91) 8016162663
          </Typography>
          <Typography variant="body2" color="text.secondary">
            (+91) 9038107043
          </Typography>
        </Grid>

        {/* Right: Registration */}
        <Grid
          item
          xs={12}
          md={4}
          sx={{ textAlign: { xs: "left", md: "right" } }}
        >
          <Typography variant="body2" color="text.secondary">
            Registration No.
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 600, color: BRAND_COLOR }}
          >
            190201619 (2025)
          </Typography>
        </Grid>
      </Grid>

      {/* Bottom line */}
      <Typography
        variant="caption"
        sx={{
          display: "block",
          textAlign: "center",
          mt: 3,
          color: "#666",
        }}
      >
        © {new Date().getFullYear()} Bimurta Puppetry Charitable Trust. All
        rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
