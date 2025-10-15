import { Box, Container, Stack, Typography, Link } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function FooterTop() {
  const quickLinks = [
    { label: "Ana Sayfa", path: "/home" },
    { label: "Hakkımızda", path: "/about-us" },
    { label: "İletişim", path: "/contact" },
  ];

  const workingHours = [
    { day: "Pazar", hours: "Kapalı" },
    { day: "Pazartesi", hours: "09.00 – 18.00" },
    { day: "Salı", hours: "09.00 – 18.00" },
    { day: "Çarşamba", hours: "09.00 – 18.00" },
    { day: "Perşembe", hours: "09.00 – 18.00" },
    { day: "Cuma", hours: "09.00 – 18.00" },
    { day: "Cumartesi", hours: "09.00 – 18.00" },
  ];

  return (
    <Box sx={{ backgroundColor: "#1e293e", color: "#fff" }}>
      <Container
        maxWidth="xl"
        sx={{ py: { xs: 6, md: 8 }, backgroundColor: "#1e293e" }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 4, md: 6 }}
          justifyContent="space-between"
        >
          {/* Şirket Bilgisi */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                mb: 2,
                color: "#fff",
              }}
            >
              Nasip Atölye
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#fff",
                lineHeight: 1.7,
                maxWidth: "300px",
              }}
            >
              Aydemirler Madeni Etiket ve Plaket San. Tic. Ltd. Şti.
            </Typography>
          </Box>

          {/* Hakkımızda - Hızlı Linkler */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: "#fff",
              }}
            >
              Hakkımızda
            </Typography>
            <Stack spacing={1}>
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  component={RouterLink}
                  to={link.path}
                  sx={{
                    color: "#fff",
                    textDecoration: "none",
                    fontSize: "0.95rem",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    "&:hover": {
                      color: "#f97316",
                      transform: "translateX(4px)",
                    },
                    "&:before": {
                      content: '"•"',
                      marginRight: "8px",
                      color: "#f97316",
                    },
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Box>

          {/* İletişim Bilgileri */}
          <Box sx={{ flex: 1 }} component={RouterLink}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: "#fff",
              }}
            >
              İletişim
            </Typography>
            <Stack spacing={2}>
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, color: "#fff", mb: 0.5 }}
                >
                  Email
                </Typography>
                <Link
                  href="mailto:info@aydemirler.com.tr"
                  sx={{
                    color: "#fff",
                    textDecoration: "none",
                    fontSize: "0.95rem",
                    "&:hover": {
                      color: "#f97316",
                    },
                  }}
                >
                  info@aydemirler.com.tr
                </Link>
              </Box>
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, color: "#fff", mb: 0.5 }}
                >
                  Adres
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#fff", lineHeight: 1.7 }}
                >
                  Yüksek Kaldırım Cad No:41
                  <br />
                  Karaköy / Beyoğlu İSTANBUL
                </Typography>
              </Box>
            </Stack>
          </Box>

          {/* Çalışma Saatleri */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: "#fff",
              }}
            >
              Çalışma Saatleri
            </Typography>
            <Stack spacing={0.5}>
              {workingHours.map((schedule, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    py: 0.5,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: schedule.hours === "Kapalı" ? "#dc2626" : "#fff",
                      fontWeight: schedule.hours === "Kapalı" ? 600 : 500,
                      minWidth: "90px",
                    }}
                  >
                    {schedule.day}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: schedule.hours === "Kapalı" ? "#dc2626" : "#fff",
                      fontWeight: schedule.hours === "Kapalı" ? 600 : 400,
                    }}
                  >
                    {schedule.hours}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
