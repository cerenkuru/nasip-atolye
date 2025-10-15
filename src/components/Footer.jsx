import { Box, Button, Stack, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ backgroundColor: "#1e293e", width: "100%" }}>
      <Box
        sx={{
          py: 4,
          px: { xs: 2, md: 6 },
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Sol taraf */}
        <Typography color="#fff" sx={{ fontWeight: 500 }}>
          © {new Date().getFullYear()} Nasip Studio
        </Typography>

        {/* Sağ taraf */}
        <Stack direction="row" spacing={3}>
          <Button size="small" sx={{ color: "#f97316" }}>
            Privacy
          </Button>
          <Button size="small" sx={{ color: "#f97316" }}>
            Terms
          </Button>
          <Button size="small" sx={{ color: "#f97316" }}>
            Contact
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
