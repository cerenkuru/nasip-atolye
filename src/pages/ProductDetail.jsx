import { useEffect, useState } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebaseConfig.ts";
import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          setProduct(null);
        }
      } catch (err) {
        console.error("Ürün çekilirken hata:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <Container className="container-contained" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography sx={{ textAlign: "center", color: "#f97316" }}>
          Ürün yükleniyor...
        </Typography>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="container-contained" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h6">Ürün bulunamadı.</Typography>
        <Button component={RouterLink} to="/products" sx={{ mt: 2 }}>
          Ürünlere dön
        </Button>
      </Container>
    );
  }

  return (
    <Box className="relative">
      <div className="absolute inset-0 tech-grid opacity-40" />
      <Container
        className="relative container-contained"
        sx={{ py: { xs: 6, md: 10 } }}
      >
        <Breadcrumbs sx={{ mb: 2 }}>
          <Button color="inherit" component={RouterLink} to="/">
            Ana Sayfa
          </Button>
          <Button color="inherit" component={RouterLink} to="/products">
            Ürünlerimiz
          </Button>
          <Typography color="text.secondary">{product.name}</Typography>
        </Breadcrumbs>

        <Paper className="rounded-2xl overflow-hidden bg-slate-800/60 border border-white/10">
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={{ xs: 0, md: 4 }}
            alignItems="center"
          >
            {/* Görsel */}
            <Box className="md:w-1/2 aspect-square bg-slate-700 rounded-2xl overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full rounded-2xl object-cover"
              />
            </Box>

            {/* Ürün Bilgisi */}
            <Box
              className="md:w-1/2"
              sx={{
                px: { xs: 4, md: 6 },
                py: { xs: 4, md: 6 },
                maxWidth: 500,
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 800 }}>
                {product.name}
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mt: 2, lineHeight: 1.6 }}
              >
                {product.description}
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{ mt: 3, flexWrap: "wrap" }}
              >
                {(product.tags || []).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 rounded-full bg-slate-700 text-sm text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </Stack>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
