import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

export default function Contact() {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "e4351eaa-891c-4b5e-b96f-3520bfc82b8e");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      console.log("Success", res);
    }
  };

  return (
    <Box className="relative">
      <div className="absolute inset-0 tech-grid opacity-40" />
      <Container
        className="relative container-contained"
        sx={{ py: { xs: 8, md: 12 } }}
      >
        <Box sx={{ display: "grid", placeItems: "center", minHeight: "60vh" }}>
          <Paper
            variant="outlined"
            className="rounded-lg bg-slate-800/60"
            sx={{
              borderColor: "#7dd3fc",
              p: { xs: 3, md: 5 },
              width: "100%",
              maxWidth: 700,
            }}
          >
            <Stack spacing={3}>
              <Typography
                variant="h6"
                sx={{ fontWeight: 800, fontSize: "1.25rem" }}
                className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent"
              >
                İletişim
              </Typography>

              <Typography color="text.secondary" sx={{ fontSize: "0.9rem" }}>
                Proje, iş birliği ya da sorularınız için formu doldurun. En kısa
                sürede dönüş yapacağım.
              </Typography>

              {/* Contact Form */}
              <form onSubmit={onSubmit}>
                <Stack spacing={2}>
                  <TextField
                    label="Ad Soyad"
                    fullWidth
                    required
                    autoComplete="name"
                    type="text"
                    name="name"
                    InputProps={{ sx: { fontSize: "0.9rem" } }}
                    InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
                  />
                  <TextField
                    label="E-posta"
                    type="email"
                    fullWidth
                    required
                    autoComplete="email"
                    name="email"
                    InputProps={{ sx: { fontSize: "0.9rem" } }}
                    InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
                  />
                  <TextField
                    label="Konu"
                    fullWidth
                    InputProps={{ sx: { fontSize: "0.9rem" } }}
                    InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
                  />
                  <TextField
                    label="Mesaj"
                    fullWidth
                    required
                    multiline
                    minRows={4}
                    name="message"
                    InputProps={{ sx: { fontSize: "0.9rem" } }}
                    InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
                  />
                </Stack>

                <Stack spacing={2} mt={3}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    justifyContent="flex-end"
                  >
                    <Button
                      variant="outlined"
                      color="inherit"
                      sx={{
                        fontSize: "0.85rem",
                        px: 2,
                        py: 0.8,
                      }}
                    >
                      İptal
                    </Button>
                    <Button
                      variant="contained"
                      color="primary"
                      type="submit"
                      sx={{
                        fontSize: "0.85rem",
                        px: 2,
                        py: 0.8,
                      }}
                    >
                      Gönder
                    </Button>
                  </Stack>
                </Stack>
              </form>

              {/* Contact Info Section */}
              <Box sx={{ mt: 3 }}>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 700, fontSize: "1rem" }}
                >
                  İletişim Bilgileri
                </Typography>
                <Typography color="text.secondary" sx={{ fontSize: "0.85rem" }}>
                  Adres: Örnek Mah. Atölye Sok. No:1, İstanbul
                </Typography>
                <Typography color="text.secondary" sx={{ fontSize: "0.85rem" }}>
                  Telefon: <a href="tel:+905555555555">+90 555 555 55 55</a>
                </Typography>
                <Typography color="text.secondary" sx={{ fontSize: "0.85rem" }}>
                  E-posta:{" "}
                  <a href="mailto:info@nasipatolye.com">info@nasipatolye.com</a>
                </Typography>

                <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                  <Button
                    variant="outlined"
                    color="primary"
                    component="a"
                    href="https://instagram.com/yourpage"
                    target="_blank"
                    sx={{ fontSize: "0.8rem", px: 2, py: 0.6 }}
                  >
                    Instagram
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    component="a"
                    href="https://twitter.com/yourpage"
                    target="_blank"
                    sx={{ fontSize: "0.8rem", px: 2, py: 0.6 }}
                  >
                    Twitter
                  </Button>
                </Stack>
              </Box>

              {/* WhatsApp Section */}
              <Box sx={{ mt: 3 }}>
                <Button
                  startIcon={<WhatsAppIcon />}
                  color="success"
                  variant="contained"
                  component="a"
                  href="https://wa.me/905360591737"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    px: 2.5,
                    py: 1,
                  }}
                >
                  WhatsApp hattı ile iletişime geç
                </Button>
                <Typography
                  color="text.secondary"
                  sx={{ mt: 1, fontSize: "0.85rem" }}
                >
                  WhatsApp üzerinden hızlıca iletişime geçebilirsiniz.
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
