import { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  InputAdornment,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { Link as RouterLink } from "react-router-dom";
import { collection, getDocs, onSnapshot } from "firebase/firestore";
import { db } from "../firebaseConfig.ts";

export default function Urunlerimiz() {
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState([]);
  const [visibleCount, setVisibleCount] = useState(16);
  const sentinelRef = useRef(null);
  const [isBootLoading, setIsBootLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "products"), (snapshot) => {
      const productsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(productsData);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tagMatch = (p) =>
      activeTags.length === 0 || activeTags.some((t) => p.tags?.includes(t));
    return products.filter(
      (p) => p.name?.toLowerCase().includes(q) && tagMatch(p)
    );
  }, [query, activeTags, products]);

  const visibleItems = filtered.slice(0, visibleCount);

  useEffect(() => {
    const timer = setTimeout(() => setIsBootLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setVisibleCount(16);
  }, [query, activeTags]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + 16, filtered.length));
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [filtered.length]);

  return (
    <Box sx={{ position: "relative" }}>
      <Container sx={{ py: { xs: 6, md: 10 } }}>
        <Paper
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: "20px",
            backgroundColor: "rgba(255,255,255,0.85)",
            border: "1px solid #fcd34d",
            boxShadow: "0 4px 20px rgba(249,115,22,0.1)",
          }}
        >
          <Stack spacing={3}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                background:
                  "linear-gradient(to right, #f97316, #fb923c, #fdba74)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Ürünlerimiz
            </Typography>

            {/* Arama Alanı */}
            <TextField
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ara: ürün adı, özellik..."
              fullWidth
              size="medium"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "#f97316" }} />
                  </InputAdornment>
                ),
              }}
            />

            {/* Filtre Butonları */}
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {["Yeni", "Popüler", "İndirim"].map((t) => (
                <Chip
                  key={t}
                  label={t}
                  sx={{
                    fontWeight: 600,
                    color: activeTags.includes(t) ? "white" : "#f97316",
                    backgroundColor: activeTags.includes(t)
                      ? "#f97316"
                      : "transparent",
                    border: "1px solid #f97316",
                    "&:hover": {
                      backgroundColor: activeTags.includes(t)
                        ? "#f97316"
                        : "#fff3e0",
                    },
                  }}
                  onClick={() =>
                    setActiveTags((prev) =>
                      prev.includes(t)
                        ? prev.filter((x) => x !== t)
                        : [...prev, t]
                    )
                  }
                />
              ))}
              <Button
                size="small"
                onClick={() => {
                  setActiveTags([]);
                  setQuery("");
                }}
                sx={{
                  color: "#f97316",
                  fontWeight: 600,
                  textTransform: "none",
                }}
              >
                Sıfırla
              </Button>
            </Stack>
          </Stack>
        </Paper>

        {/* Ürün Kartları */}
        <Box sx={{ mt: 5 }}>
          {loading ? (
            <Container sx={{ py: 10 }}>
              <Typography sx={{ color: "#f97316", textAlign: "center" }}>
                Ürünler yükleniyor...
              </Typography>
            </Container>
          ) : (
            <>
              <Box
                sx={{
                  display: "grid",
                  gap: 4,
                  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                }}
              >
                {isBootLoading
                  ? Array.from({ length: 8 }).map((_, i) => (
                      <Paper
                        key={`sk-${i}`}
                        className="rounded-lg overflow-hidden border border-orange-200"
                      >
                        <Skeleton
                          variant="rectangular"
                          className="w-full"
                          height={0}
                          sx={{ paddingBottom: "75%" }}
                        />
                        <Box sx={{ p: 3, pl: 4 }}>
                          <Skeleton width="60%" height={24} />
                          <Skeleton width="90%" height={18} sx={{ mt: 2 }} />
                        </Box>
                      </Paper>
                    ))
                  : visibleItems.map((p) => (
                      <Paper
                        key={p.id}
                        sx={{
                          borderRadius: "12px",
                          overflow: "hidden",
                          border: "1px solid #fde68a",
                          backgroundColor: "rgba(255,255,255,0.9)",
                          transition: "all 0.35s ease",
                          "&:hover": {
                            transform: "translateY(-4px)",
                            boxShadow:
                              "0 8px 20px rgba(249,115,22,0.25), 0 0 10px rgba(251,191,36,0.15)",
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
                              borderRadius: 0,
                            },
                          }}
                        >
                          <RouterLink to={`/products/${p.id}`}>
                            <img src={p.imageUrl} alt={p.name} />
                          </RouterLink>
                        </Box>

                        <Box sx={{ p: 3, pl: 4 }}>
                          <Typography
                            variant="subtitle1"
                            sx={{
                              fontWeight: 700,
                              color: "#f97316",
                              mb: 1,
                              "& a": {
                                textDecoration: "none",
                                color: "#f97316",
                                "&:hover": { textDecoration: "underline" },
                              },
                            }}
                          >
                            <RouterLink to={`/products/${p.id}`}>
                              {p.name}
                            </RouterLink>
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{ color: "text.secondary", lineHeight: 1.5 }}
                          >
                            {p.description}
                          </Typography>
                        </Box>
                      </Paper>
                    ))}
              </Box>
              <div ref={sentinelRef} />
            </>
          )}
        </Box>
      </Container>
    </Box>
  );
}
