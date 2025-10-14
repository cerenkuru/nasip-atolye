import {
  Container,
  Box,
  Stack,
  Typography,
  Button,
  Paper,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { products } from "./data/products";

function Hero() {
  return (
    <Box sx={{ py: { xs: 5, md: 6 }, mt: "100px" }}>
      <Container maxWidth="lg">
        <Box textAlign={{ xs: "center", md: "left" }}>
          <Typography variant="h2" sx={{ fontWeight: 900, mb: 2 }}>
            Crafting beautiful, fast web experiences
          </Typography>
          <Typography variant="h6" className="text-slate-600" sx={{ mb: 4 }}>
            I build modern, accessible interfaces with React, MUI and Tailwind.
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent={{ xs: "center", md: "flex-start" }}
          >
            <Button size="large" variant="contained">
              See Work
            </Button>
            <Button size="large" variant="outlined" color="secondary">
              Get in Touch
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

function ProductsOverview() {
  const topFour = products.slice(0, 4);
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "start", sm: "center" }}
        justifyContent="space-between"
        sx={{ mb: 3 }}
      >
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          Ürünlerden Öne Çıkanlar
        </Typography>
        <Button
          component={RouterLink}
          to="/urunlerimiz"
          variant="outlined"
          color="secondary"
        >
          Daha fazla ürün gör
        </Button>
      </Stack>
      <Box
        sx={{
          display: "flex",
          gap: 2.5,
          flexWrap: "nowrap",
          overflowX: "auto",
          pb: 1,
        }}
      >
        {topFour.map((p) => (
          <Paper
            key={p.id}
            className="rounded-2xl overflow-hidden bg-slate-800/60 border border-white/10 hover:shadow-lg transition-shadow"
            sx={{ flex: { xs: "0 0 85%", sm: "0 0 48%", md: "0 0 24%" } }}
          >
            <div className="aspect-square bg-gradient-to-br from-slate-700 to-slate-600 p-3">
              <RouterLink to={`/urun/${p.id}`}>
                <div className="w-full h-full rounded-xl overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </RouterLink>
            </div>
            <div className="p-4">
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                <RouterLink to={`/urun/${p.id}`}>{p.title}</RouterLink>
              </Typography>
              <Typography color="text.secondary" className="mt-1">
                {p.description}
              </Typography>
            </div>
          </Paper>
        ))}
      </Box>
    </Container>
  );
}

function App() {
  return (
    <>
      <Hero />
      <ProductsOverview />
    </>
  );
}

export default App;
