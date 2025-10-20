import { useState, useEffect } from "react";
import {
  Container,
  Box,
  Stack,
  Typography,
  Button,
  Paper,
  IconButton,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { products } from "./data/products";

const carouselSlides = [
  {
    id: 1,
    title: "Özel Tasarımlar, Profesyonel Baskı",
    subtitle: "Benzersiz Tasarım, Profesyonel Baskı",
    buttonText1: "Ürünleri İncele",
    buttonText2: "İletişime Geç",
  },
  {
    id: 2,
    title: "Özel Tasarımlar, Profesyonel Baskı",
    subtitle: "Benzersiz Tasarım, Profesyonel Baskı",
    buttonText1: "Ürünleri İncele",
    buttonText2: "İletişime Geç",
  },
  {
    id: 3,
    title: "Özel Tasarımlar, Profesyonel Baskı",
    subtitle: "Benzersiz Tasarım, Profesyonel Baskı",
    buttonText1: "Ürünleri İncele",
    buttonText2: "İletişime Geç",
  },
  {
    id: 4,
    title: "Özel Tasarımlar, Profesyonel Baskı",
    subtitle: "Benzersiz Tasarım, Profesyonel Baskı",
    buttonText1: "Ürünleri İncele",
    buttonText2: "İletişime Geç",
  },
  {
    id: 5,
    title: "Özel Tasarımlar, Profesyonel Baskı",
    subtitle: "Benzersiz Tasarım, Profesyonel Baskı",
    buttonText1: "Ürünleri İncele",
    buttonText2: "İletişime Geç",
  },
];

function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);
  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  const prevSlide = () =>
    setCurrentSlide(
      (prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length
    );

  return (
    <Box
      sx={{
        py: { xs: 4, sm: 6, md: 8 },
        position: "relative",
        backgroundColor: "#1e293b",
        overflow: "hidden",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          color: "white",
          position: "relative",
          minHeight: { xs: "260px", sm: "340px", md: "440px" },
        }}
      >
        {/* Sol Ok */}
        <IconButton
          onClick={prevSlide}
          sx={{
            position: "absolute",
            left: { xs: -10, sm: -20, md: -70 },
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 2,
            backgroundColor: "rgba(249, 115, 22, 0.1)",
            width: { xs: 34, sm: 42, md: 48 },
            height: { xs: 34, sm: 42, md: 48 },
            "&:hover": { backgroundColor: "rgba(249, 115, 22, 0.2)" },
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "18px", sm: "22px", md: "24px" },
              fontWeight: 700,
              color: "#f97316",
            }}
          >
            ‹
          </Typography>
        </IconButton>

        {/* Slide İçeriği */}
        {carouselSlides.map((slide, index) => (
          <Box
            key={slide.id}
            sx={{
              position: "absolute",
              inset: 0,
              opacity: currentSlide === index ? 1 : 0,
              transition: "opacity 0.6s ease-in-out",
              pointerEvents: currentSlide === index ? "auto" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              px: { xs: 2, sm: 3, md: 4 },
            }}
          >
            <Box>
              <Typography
                variant="h2"
                sx={{
                  fontSize: {
                    xs: "1.4rem",
                    sm: "2rem",
                    md: "2.6rem",
                    lg: "3rem",
                  },
                  fontWeight: 900,
                  mb: { xs: 1.5, sm: 2 },
                }}
              >
                {slide.title}
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontSize: { xs: "0.9rem", sm: "1.1rem", md: "1.25rem" },
                  mb: { xs: 2.5, sm: 3.5 },
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                {slide.subtitle}
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                justifyContent="center"
                alignItems="center"
              >
                <Button
                  size="medium"
                  variant="contained"
                  to="/products"
                  component={RouterLink}
                  sx={{
                    fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },
                    px: { xs: 2, sm: 3 },
                    py: { xs: 0.6, sm: 0.8, md: 1 },
                    borderRadius: "9999px",
                    background: "linear-gradient(to right, #f97316, #fb923c)",
                    "&:hover": {
                      background: "linear-gradient(to right, #fb923c, #fdba74)",
                    },
                  }}
                >
                  {slide.buttonText1}
                </Button>
                <Button
                  size="medium"
                  variant="outlined"
                  color="secondary"
                  to="/contact"
                  component={RouterLink}
                  sx={{
                    borderRadius: "9999px",
                    fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },
                    px: { xs: 2, sm: 3 },
                    py: { xs: 0.6, sm: 0.8, md: 1 },
                    borderColor: "#f97316",
                    color: "#f97316",
                    "&:hover": {
                      backgroundColor: "#f97316",
                      color: "white",
                      borderColor: "#f97316",
                    },
                  }}
                >
                  {slide.buttonText2}
                </Button>
              </Stack>
            </Box>
          </Box>
        ))}

        {/* Sağ Ok */}
        <IconButton
          onClick={nextSlide}
          sx={{
            position: "absolute",
            right: { xs: -10, sm: -20, md: -70 },
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 2,
            backgroundColor: "rgba(249, 115, 22, 0.1)",
            width: { xs: 34, sm: 42, md: 48 },
            height: { xs: 34, sm: 42, md: 48 },
            "&:hover": { backgroundColor: "rgba(249, 115, 22, 0.2)" },
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "18px", sm: "22px", md: "24px" },
              fontWeight: 700,
              color: "#f97316",
            }}
          >
            ›
          </Typography>
        </IconButton>

        {/* Dots */}
        <Stack
          direction="row"
          spacing={1}
          justifyContent="center"
          sx={{
            mt: { xs: 3, sm: 4 },
            position: "absolute",
            bottom: { xs: 16, sm: 20 },
            left: 0,
            right: 0,
          }}
        >
          {carouselSlides.map((_, index) => (
            <Box
              key={index}
              onClick={() => goToSlide(index)}
              sx={{
                width: currentSlide === index ? 20 : 8,
                height: 8,
                borderRadius: "6px",
                backgroundColor: currentSlide === index ? "#f97316" : "#d1d5db",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

function ProductsOverview() {
  const topFour = products.slice(0, 4);

  return (
    <Container
      maxWidth="xl"
      sx={{
        py: { xs: 6, md: 10 },
        px: { xs: 3, sm: 6, md: 8 },
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "start", sm: "center" }}
        justifyContent="space-between"
        sx={{ mb: 5 }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            WebkitBackgroundClip: "text",
            color: "#f97316",
          }}
        >
          Öne Çıkan Ürünler
        </Typography>
        <Button
          component={RouterLink}
          to="/products"
          variant="outlined"
          color="secondary"
          sx={{
            borderColor: "#f97316",
            color: "#f97316",
            fontWeight: 600,
            "&:hover": {
              backgroundColor: "#f97316",
              color: "white",
              borderColor: "#f97316",
            },
          }}
        >
          Daha fazla ürün gör
        </Button>
      </Stack>

      {/* Kartlar */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)", // 👈 4 ürün eşit dağılır
          },
          gap: 3,
        }}
      >
        {topFour.map((p) => (
          <Paper
            key={p.id}
            elevation={3}
            sx={{
              borderRadius: 3,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.1)",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-5px) scale(1.02)",
                boxShadow: "0 8px 18px rgba(249,115,22,0.25)",
                borderColor: "rgba(249,115,22,0.4)",
              },
            }}
          >
            {/* Görsel */}
            <Box
              sx={{
                height: 180,
                overflow: "hidden",
                "& img": {
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                },
                "&:hover img": {
                  transform: "scale(1.08)",
                },
              }}
            >
              <RouterLink to={`/products/${p.id}`}>
                <img src={p.image} alt={p.title} />
              </RouterLink>
            </Box>

            {/* Bilgi Alanı */}
            <Box sx={{ p: 2 }}>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  color: "#000",
                  mb: 0.5,
                  "& a": {
                    color: "#000",
                    textDecoration: "none",
                    "&:hover": { color: "#f97316" },
                  },
                }}
              >
                <RouterLink to={`/products/${p.id}`}>{p.title}</RouterLink>
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "#555",
                  mb: 1.5,
                  lineHeight: 1.4,
                  minHeight: "2.8em",
                }}
              >
                {p.description}
              </Typography>

              <Button
                size="small"
                variant="contained"
                component={RouterLink}
                to={`/products/${p.id}`}
                sx={{
                  textTransform: "none",
                  borderRadius: "9999px",
                  px: 2.5,
                  py: 0.5,
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  background: "linear-gradient(to right, #f97316, #fb923c)",
                  "&:hover": {
                    background: "linear-gradient(to right, #fb923c, #fdba74)",
                  },
                }}
              >
                İncele
              </Button>
            </Box>
          </Paper>
        ))}
      </Box>
    </Container>
  );
}

function App() {
  return (
    <>
      <HeroCarousel />
      <ProductsOverview />
    </>
  );
}

export default App;
