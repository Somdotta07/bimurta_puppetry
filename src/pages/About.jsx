import { Box, Typography } from "@mui/material";

const AboutPage = () => {
  return (
    <Box sx={{ px: { xs: 2, md: 6 }, py: 4, maxWidth: 900 }}>
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, color: "#3b143f", mb: 2 }}
      >
        About Us
      </Typography>

      <Typography variant="body1" color="text.secondary" paragraph>
        Bimurta Puppetry Charitable Trust works to preserve and promote the rich
        tradition of puppetry through performances, community engagement, and
        education.
      </Typography>

      <Typography variant="body1" color="text.secondary" paragraph>
        Our puppet shows have been presented at various cultural events, festivals,
        and private functions across India. Notably, we have created puppets for
        Durga Puja celebrations,including the Kashi Bose Lane Durga Puja pandal 2025. Puppets have also been created for other
        organisations, contributing to the festive and cultural celebrations.
      </Typography>

      <Typography variant="body1" color="text.secondary" paragraph>
        The Trust conducts many workshops with children throughout the year,
        helping them learn puppetry and creative expression. These workshops are
        organised regularly, with special focus during summer vacations and Puja
        holidays.
      </Typography>

      <Typography variant="body1" color="text.secondary">
        Through performances, workshops, and collaborations, Bimurta Puppetry
        Charitable Trust continues its effort to keep the art of puppetry alive
        and meaningful for future generations.
      </Typography>
    </Box>
  );
};

export default AboutPage;
