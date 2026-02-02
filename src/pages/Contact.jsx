import { Box, Typography, Grid, Paper } from "@mui/material";

const BRAND_COLOR = "#5A2A2A";

const ContactPage = () => {
  return (
    <Box sx={{ px: { xs: 2, md: 6 }, py: 4 }}>
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, color: BRAND_COLOR, mb: 3 }}
      >
        Contact Us
      </Typography>

      <Grid container spacing={4}>
        {/* Contact Details */}
        <Grid item xs={12} md={5}>
          <Paper elevation={0} sx={{ p: 3, backgroundColor: "#faf9f8" }}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: BRAND_COLOR, mb: 1 }}
            >
              Bimurta Puppetry Charitable Trust
            </Typography>

            <Typography variant="body2" color="text.secondary" paragraph>
              D1/2 R. K. Puram, Missionpally<br />
              Sonarpur, Kolkata – 700150<br />
              West Bengal, India
            </Typography>

            <Typography variant="body2" color="text.secondary">
              <strong>Email:</strong> contact@bimurta.org ; bpuppetaryct@gmail.com
            </Typography>

            <Typography variant="body2" color="text.secondary">
              <strong>Phone:</strong> (+91) 80 16 16 26 63 / (+91) 9038107043
            </Typography>
                        <Typography variant="body2" color="text.secondary">
              <strong>Whatsapp:</strong> (+91) 80 16 16 26 63
            </Typography>
          </Paper>
        </Grid>

        {/* Google Map */}
        <Grid item xs={12} md={7}>
          <Paper elevation={0} sx={{ p: 1 }}>
            <Box
              component="iframe"
              title="Google Map Location"
              src="https://www.google.com/maps?q=Sonarpur%20Kolkata%20700150&output=embed"
              sx={{
                width: "100%",
                height: 300,
                border: 0,
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ContactPage;
