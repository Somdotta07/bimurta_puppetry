import { Box, Typography, Grid, Paper } from "@mui/material";
import img1 from "../assets/img1.jpeg";

const Section = ({ title, children }) => (
  <Box sx={{ mb: 6 }}>
    <Typography
      variant="h5"
      sx={{
        mb: 2,
        fontWeight: 600,
        color: "#5A2A2A",
      }}
    >
      {title}
    </Typography>
    {children}
  </Box>
);

const Placeholder = ({ label }) => (
  <Paper
    elevation={0}
    sx={{
      height: 200,
      border: "2px dashed #ccc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#888",
      fontStyle: "italic",
    }}
  >
    {label}
  </Paper>
);

const HomePage = () => {
  return (
    <Box sx={{ px: { xs: 2, md: 6 }, py: 4 }}>
      {/* Intro / Hero */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          // justifyContent: "space-between",
          mb: 8,
          gap: 1,
          flexWrap: { xs: "wrap", md: "nowrap" },
        }}
      >
        <Box sx={{ flex: 1, minWidth: 300, mr: { md: 4 } }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, color: "#3b143f", mb: 1 }}
          >
            Preserving the Art of Puppetry
          </Typography>
          <Typography variant="body1" color="text.secondary" maxWidth={700}>
            Bimurta Puppetry Charitable Trust is dedicated to preserving,
            promoting, and passing on the rich traditions of puppetry through
            performance, education, and community engagement.
          </Typography>
        </Box>

        <Box
          component="img"
          src={img1}
          alt="mask"
          sx={{ height: 350, width: 400, }}
        />
      </Box>
      {/* About Snapshot */}
      <Section title="What We Do">
        <Typography variant="body1" color="text.secondary" maxWidth={800}>
          We work with artists, educators, and communities to keep traditional
          puppetry alive while exploring contemporary storytelling methods.
          Workshops, performances, and archival documentation form the core of
          our work.
        </Typography>
      </Section>

      {/* Media Section */}
      <Section title="Our Work in Pictures & Videos">
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Placeholder label="Video Section (YouTube / Vimeo embeds)" />
          </Grid>
          <Grid item xs={12} md={6}>
            <Placeholder label="Image Gallery (Performances / Workshops)" />
          </Grid>
                    <Grid item xs={12} md={6}>
            <Placeholder label="Image Gallery (Performances / Workshops)" />
          </Grid>
                    <Grid item xs={12} md={6}>
            <Placeholder label="Image Gallery (Performances / Workshops)" />
          </Grid>
        </Grid>
      </Section>

      {/* Call to Action */}
      <Section title="Get Involved">
        <Typography variant="body1" color="text.secondary" maxWidth={800}>
          Support traditional puppetry by attending performances, participating
          in workshops, or collaborating with us on cultural initiatives.
        </Typography>
      </Section>
    </Box>
  );
};

export default HomePage;
