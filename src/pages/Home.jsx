import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Stack,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

import img1 from "../assets/img1.jpeg";
import train from "../assets/train.png";
import puppetMask1 from "../assets/puppet-mask-1.jpeg";
import puppetMask2 from "../assets/puppet-mask-2.jpeg";
import puppetMask3 from "../assets/img4.png";
import puppetModel1 from "../assets/img2.jpeg";
import video1 from "../assets/event-video.mp4";

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <Box sx={{ mb: 4, textAlign: "center" }}>
    {eyebrow && (
      <Typography
        sx={{
          textTransform: "uppercase",
          letterSpacing: 2,
          fontSize: "0.8rem",
          fontWeight: 700,
          color: "#A04A2A",
          mb: 1,
        }}
      >
        {eyebrow}
      </Typography>
    )}
    <Typography
      variant="h4"
      sx={{
        fontWeight: 700,
        color: "#3b143f",
        mb: 1,
      }}
    >
      {title}
    </Typography>
    {subtitle && (
      <Typography
        variant="body1"
        sx={{
          color: "text.secondary",
          maxWidth: 780,
          mx: "auto",
        }}
      >
        {subtitle}
      </Typography>
    )}
  </Box>
);

const FeatureCard = ({ title, text }) => (
  <Card
    elevation={0}
    sx={{
      height: "100%",
      borderRadius: 4,
      border: "1px solid #eadfd8",
      background: "#fffaf7",
    }}
  >
    <CardContent sx={{ p: 3 }}>
      <Typography
        variant="h6"
        sx={{ fontWeight: 700, color: "#5A2A2A", mb: 1.5 }}
      >
        {title}
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: "text.secondary", lineHeight: 1.8 }}
      >
        {text}
      </Typography>
    </CardContent>
  </Card>
);

const HomePage = () => {
  return (
    <Box sx={{ backgroundColor: "#fcf8f4" }}>
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
        {/* Hero */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 6,
            background:
              "linear-gradient(135deg, rgba(255,248,241,1) 0%, rgba(247,236,231,1) 100%)",
            mb: 8,
            overflow: "hidden",
          }}
        >
          <Grid
            container
            spacing={4}
            alignItems="center"
            direction={{ xs: "column-reverse", md: "row" }}
          >
            <Grid item xs={12} md={6}>
              <Typography
                sx={{
                  textTransform: "uppercase",
                  letterSpacing: 2,
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  color: "#A04A2A",
                  mb: 1.5,
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                Traditional Puppetry • Performance • Craft
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  color: "#3b143f",
                  mb: 2,
                  lineHeight: 1.2,
                  fontSize: { xs: "2rem", md: "3rem" },
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                Preserving the Living Art of Puppetry
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  maxWidth: { xs: "100%", md: 600 },
                  lineHeight: 1.9,
                  mb: 3,
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                Bimurta Puppetry Charitable Trust works to preserve, promote,
                and reimagine puppetry through performances, handcrafted puppet
                making, workshops, and cultural collaborations for communities
                and events.
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                  justifyContent: { xs: "center", md: "flex-start" },
                  alignItems: "center",
                }}
              >
                <Button
                  href="#features"
                  variant="contained"
                  sx={{
                    px: 3,
                    py: 1.2,
                    borderRadius: 999,
                    backgroundColor: "#6A1B4D",
                    textTransform: "none",
                    fontWeight: 600,
                    "&:hover": {
                      backgroundColor: "#53133b",
                    },
                  }}
                >
                  Explore Our Work
                </Button>

                <Button
                  component={RouterLink}
                  to="/contact"
                  variant="outlined"
                  sx={{
                    px: 3,
                    py: 1.2,
                    borderRadius: 999,
                    borderColor: "#6A1B4D",
                    color: "#6A1B4D",
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                >
                  Contact for Events
                </Button>
              </Stack>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src={train}
                alt="Puppet art"
                sx={{
                  width: "100%",
                  height: { xs: 220, sm: 280, md: 330 },
                  objectFit: "contain",
                  borderRadius: 5,
                  boxShadow: "0 20px 45px rgba(0,0,0,0.12)",
                  display: "block",
                  mx: "auto",
                }}
              />
            </Grid>
          </Grid>
        </Paper>

        {/* What We Do */}
        <Box sx={{ mb: 8 }}>
          <SectionTitle
            eyebrow="What We Do"
            title="Art, Performance, and Cultural Continuity"
            subtitle="We combine traditional puppetry practices with live storytelling, educational engagement, and handcrafted puppet creation for stage performances, festivals, schools, and community events."
          />

          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <FeatureCard
                title="Puppet Performances"
                text="We create and present small-scale puppet dance and drama performances for cultural events, clubs, institutions, and community gatherings."
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FeatureCard
                title="Custom Puppet Making"
                text="We design and craft expressive puppets, masks, and character heads for performances, themed events, and artistic collaborations."
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FeatureCard
                title="Workshops & Outreach"
                text="We engage children, students, and communities through storytelling, demonstration sessions, and hands-on puppetry learning experiences."
              />
            </Grid>
          </Grid>
        </Box>

        {/* Gallery */}
        <Box id="features" sx={{ mb: 8 }}>
          <SectionTitle
            eyebrow="Featured Works"
            title="Crafted Characters and Performance Pieces"
            subtitle="A glimpse into our handcrafted puppet forms and visual storytelling practice."
          />

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2, borderRadius: 4 }}>
                <Box
                  component="img"
                  src={puppetMask1}
                  alt="Festival Character Head"
                  sx={{
                    width: "100%",
                    height: 420,
                    objectFit: "contain",
                    display: "block",
                    backgroundColor: "#f8f3ee",
                    borderRadius: 3,
                  }}
                />
                <Typography sx={{ mt: 2, fontWeight: 600 }}>
                  Festival Character Head
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2, borderRadius: 4 }}>
                <Box
                  component="img"
                  src={puppetMask2}
                  alt="Animal Character Mask"
                  sx={{
                    width: "100%",
                    height: 420,
                    objectFit: "contain",
                    display: "block",
                    backgroundColor: "#f8f3ee",
                    borderRadius: 3,
                  }}
                />
                <Typography sx={{ mt: 2, fontWeight: 600 }}>
                  Animal Character Mask
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2, borderRadius: 4 }}>
                <Box
                  component="img"
                  src={puppetModel1}
                  alt="Animal Character Mask"
                  sx={{
                    width: "100%",
                    height: 420,
                    objectFit: "contain",
                    display: "block",
                    backgroundColor: "#f8f3ee",
                    borderRadius: 3,
                  }}
                />
                <Typography sx={{ mt: 2, fontWeight: 600 }}>
                  Festival Character Model
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2, borderRadius: 4 }}>
                <Box
                  component="img"
                  src={puppetMask3}
                  alt="Animal Character Mask"
                  sx={{
                    width: "100%",
                    height: 420,
                    objectFit: "contain",
                    display: "block",
                    backgroundColor: "#f8f3ee",
                    borderRadius: 3,
                  }}
                />
                <Typography sx={{ mt: 2, fontWeight: 600 }}>
                  Drama & Festival Character Masks
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ mb: 8 }}>
          <SectionTitle
            eyebrow="Featured Performance"
            title="Performance in Motion"
            subtitle="A glimpse into our handcrafted puppet forms and visual storytelling practice, including featured performances at the 2025 KashiBoselane Durga Puja event."
          />

          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: 900,
              }}
            >
              <Box
                component="video"
                src={video1}
                autoPlay
                muted
                loop
                playsInline
                controls={false}
                sx={{
                  width: "100%",
                  height: "auto",
                  aspectRatio: "16 / 9",
                  objectFit: "cover",
                  borderRadius: 4,
                  display: "block",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                  backgroundColor: "#000",
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* About */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 5,
            backgroundColor: "#fff",
            border: "1px solid #eee2da",
            mb: 8,
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, color: "#3b143f", mb: 2 }}
              >
                Why This Work Matters
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: "text.secondary", lineHeight: 1.9, mb: 2 }}
              >
                Puppetry is not only a performance tradition but also a powerful
                cultural archive of stories, gestures, music, and visual craft.
                Our work aims to keep this tradition alive by bringing it into
                contemporary spaces without losing its handmade soul.
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: "text.secondary", lineHeight: 1.9 }}
              >
                Through performances, puppet construction, and collaborations,
                we hope to inspire curiosity, joy, and deeper appreciation for
                this living art form.
              </Typography>
            </Grid>

            {/* <Grid item xs={12} md={5}>
              <Box
                component="img"
                src={puppetMask1}
                alt="Handmade puppet"
                sx={{
                  width: "100%",
                  height: 320,
                  objectFit: "cover",
                  borderRadius: 4,
                }}
              />
            </Grid> */}
          </Grid>
        </Paper>

        {/* CTA */}
        <Paper
          elevation={0}
          sx={{
            textAlign: "center",
            py: 5,
            px: 3,
            borderRadius: 5,
            background:
              "linear-gradient(135deg, rgba(74,31,45,1) 0%, rgba(106,27,77,1) 100%)",
            color: "#fff",
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1.5 }}>
            Bring Puppetry to Your Event
          </Typography>
          <Typography
            variant="body1"
            sx={{
              maxWidth: 760,
              mx: "auto",
              opacity: 0.9,
              mb: 3,
              lineHeight: 1.8,
            }}
          >
            Collaborate with us for cultural programs, club events, school
            workshops, performances, and handcrafted puppet commissions.
          </Typography>
          <Button
            variant="contained"
            sx={{
              px: 4,
              py: 1.2,
              borderRadius: 999,
              textTransform: "none",
              fontWeight: 700,
              backgroundColor: "#F4C95D",
              color: "#3b143f",
              "&:hover": {
                backgroundColor: "#e9ba44",
              },
            }}
          >
            Get in Touch
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default HomePage;
