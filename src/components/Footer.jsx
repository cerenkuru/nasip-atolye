import { Box, Button, Container, Stack, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box className="border-t border-orange-200 bg-white/70 backdrop-blur">
      <Container className="container-contained" sx={{ py: 4 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography color="text.secondary">
            © {new Date().getFullYear()} Nasip Studio
          </Typography>
          <Stack direction="row" spacing={3}>
            <Button size="small">Privacy</Button>
            <Button size="small">Terms</Button>
            <Button size="small">Contact</Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
