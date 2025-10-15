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
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length
    );
  };

  return (
    <Box
      className="text-white"
      sx={{
        py: { xs: 5, md: 6 },
        // mt: "px",
        position: "relative",
        backgroundColor: "#1e293b",
      }}
    >
      <Container>
        <Box
          sx={{
            position: "relative",
            minHeight: { xs: "300px", md: "500px" },
          }}
        >
          {/* Sol Ok */}
          <IconButton
            onClick={prevSlide}
            sx={{
              position: "absolute",
              left: { xs: -20, md: -200 },
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 2,
              backgroundColor: "rgba(249, 115, 22, 0.1)",
              width: 48,
              height: 48,
              "&:hover": { backgroundColor: "rgba(249, 115, 22, 0.2)" },
            }}
          >
            <Typography
              sx={{ fontSize: "24px", fontWeight: 700, color: "#f97316" }}
            >
              ‹
            </Typography>
          </IconButton>

          {/* Carousel İçeriği */}
          {carouselSlides.map((slide, index) => (
            <Box
              key={slide.id}
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                opacity: currentSlide === index ? 1 : 0,
                transition: "opacity 0.5s ease-in-out",
                pointerEvents: currentSlide === index ? "auto" : "none",
              }}
            >
              <Box
                textAlign={{ xs: "center", md: "left", color: "white" }}
                sx={{ py: 6 }}
              >
                <Typography variant="h2" sx={{ fontWeight: 900, mb: 2 }}>
                  {slide.title}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ mb: 4, color: "rgba(255, 255, 255, 0.7)" }}
                >
                  {slide.subtitle}
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  justifyContent={{ xs: "center", md: "flex-start" }}
                >
                  <Button
                    size="large"
                    variant="contained"
                    to={`/products`}
                    component={RouterLink}
                  >
                    {slide.buttonText1}
                  </Button>
                  <Button
                    size="large"
                    variant="outlined"
                    color="secondary"
                    to={`/contact`}
                    component={RouterLink}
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
              right: { xs: -20, md: 0 },
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 2,
              backgroundColor: "rgba(249, 115, 22, 0.1)",
              width: 48,
              height: 48,
              "&:hover": { backgroundColor: "rgba(249, 115, 22, 0.2)" },
            }}
          >
            <Typography
              sx={{ fontSize: "24px", fontWeight: 700, color: "#f97316" }}
            >
              ›
            </Typography>
          </IconButton>
        </Box>

        {/* Dots - Alt kısımda */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mt: 4,
          }}
        >
          <Stack direction="row" spacing={1}>
            {carouselSlides.map((_, index) => (
              <Box
                key={index}
                onClick={() => goToSlide(index)}
                sx={{
                  width: currentSlide === index ? 32 : 12,
                  height: 12,
                  borderRadius: "6px",
                  backgroundColor:
                    currentSlide === index ? "#f97316" : "#d1d5db",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor:
                      currentSlide === index ? "#fb923c" : "#9ca3af",
                  },
                }}
              />
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

function ProductsOverview() {
  const topFour = products.slice(0, 4);

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 6, md: 10 } }}>
      {/* Başlık kısmı */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "start", sm: "center" }}
        justifyContent="space-between"
        sx={{ mb: 5 }}
      >
        <Typography
          variant="h4"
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
          display: "flex",
          gap: 3,
          flexWrap: "nowrap",
          overflowX: "auto",
          scrollBehavior: "smooth",
          pb: 2,
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {topFour.map((p) => (
          <Paper
            key={p.id}
            elevation={4}
            sx={{
              flex: { xs: "0 0 85%", sm: "0 0 48%", md: "0 0 23%" },
              borderRadius: 4,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.1)",
              transition: "all 0.35s ease",
              position: "relative",
              "&:hover": {
                transform: "translateY(-6px) scale(1.02)",
                boxShadow: "0 8px 24px rgba(249,115,22,0.25)",
                borderColor: "rgba(249,115,22,0.4)",
              },
            }}
          >
            {/* Görsel */}
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                height: 260,
                "& img": {
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                },
                "&:hover img": {
                  transform: "scale(1.1)",
                },
              }}
            >
              <RouterLink to={`/products/${p.id}`}>
                <img src={p.image} alt={p.title} />
              </RouterLink>

              {/* Hover overlay efekti */}
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0))",
                  opacity: 0,
                  transition: "opacity 0.4s ease",
                  "&:hover": { opacity: 1 },
                }}
              />
            </Box>

            {/* Bilgi Alanı */}
            <Box sx={{ p: 3 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: "#000",
                  mb: 1,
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
                  color: "#000",
                  mb: 2,
                  lineHeight: 1.5,
                  minHeight: "3em",
                }}
              >
                {p.description}
              </Typography>

              <Button
                variant="contained"
                component={RouterLink}
                to={`/products/${p.id}`}
                sx={{
                  textTransform: "none",
                  borderRadius: "9999px",
                  px: 3,
                  py: 1,
                  fontWeight: 600,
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
