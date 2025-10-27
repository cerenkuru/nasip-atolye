import { useState, useEffect } from "react";
import {
  Container,
  Box,
  Stack,
  Typography,
  Button,
  Paper,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebaseConfig.ts";
import { ArrowRight } from "lucide-react";

export default function ProducstsOverview() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "products"), (snapshot) => {
      setProducts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const topFour = products.slice(0, 4);

  return (
    <Container
      maxWidth="xl"
      sx={{ py: { xs: 6, md: 10 }, px: { xs: 3, sm: 6, md: 8 } }}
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

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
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
                "&:hover img": { transform: "scale(1.08)" },
              }}
            >
              <RouterLink to={`/products/${p.id}`}>
                <img src={p.imageUrl} alt={p.name} />
              </RouterLink>
            </Box>

            <Box sx={{ p: 1 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 1,
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 700,
                    padding: 2,
                    color: "#000",
                    "& a": {
                      color: "#000",
                      textDecoration: "none",
                      "&:hover": { color: "#f97316" },
                    },
                  }}
                >
                  <RouterLink to={`/products/${p.id}`}>{p.name}</RouterLink>
                </Typography>

                <Button
                  size="small"
                  variant="contained"
                  component={RouterLink}
                  to={`/products/${p.id}`}
                  sx={{
                    minWidth: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "linear-gradient(to right, #f97316, #fb923c)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    "&:hover": {
                      background: "linear-gradient(to right, #fb923c, #fdba74)",
                    },
                  }}
                >
                  <ArrowRight size={20} color="#fff" />
                </Button>
              </Box>
            </Box>
          </Paper>
        ))}
      </Box>
    </Container>
  );
}
