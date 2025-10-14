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
import { products } from "../data/products";
import { Link as RouterLink } from "react-router-dom";

export default function Urunlerimiz() {
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState([]);
  const [visibleCount, setVisibleCount] = useState(16);
  const sentinelRef = useRef(null);
  const [isBootLoading, setIsBootLoading] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tagMatch = (p) =>
      activeTags.length === 0 || activeTags.some((t) => p.tags?.includes(t));
    return products.filter(
      (p) => p.title.toLowerCase().includes(q) && tagMatch(p)
    );
  }, [query, activeTags]);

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
    <Box className="relative">
      <div className="absolute inset-0 tech-grid opacity-40" />
      <Container
        className="relative container-contained"
        sx={{ py: { xs: 6, md: 10 } }}
      >
        <Paper className="p-5 md:p-7 rounded-2xl bg-slate-800/60 border border-white/10">
          <Stack spacing={3}>
            <Typography
              variant="h4"
              sx={{ fontWeight: 900 }}
              className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent"
            >
              Ürünlerimiz
            </Typography>
            <TextField
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ara: ürün adı, özellik..."
              fullWidth
              size="medium"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {["Yeni", "Popüler", "İndirim"].map((t) => (
                <Chip
                  key={t}
                  label={t}
                  color={activeTags.includes(t) ? "primary" : "default"}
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
              >
                Sıfırla
              </Button>
            </Stack>
          </Stack>
        </Paper>

        <Box sx={{ mt: 5 }}>
          <Box
            sx={{
              display: "grid",
              gap: 5,
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            }}
          >
            {isBootLoading
              ? Array.from({ length: 8 }).map((_, i) => (
                  <Paper
                    key={`sk-${i}`}
                    className="rounded-2xl overflow-hidden bg-slate-800/60 border border-white/10"
                  >
                    <Skeleton
                      variant="rectangular"
                      className="w-full"
                      height={0}
                      sx={{ paddingBottom: "100%" }}
                    />
                    <div className="p-4">
                      <Skeleton width="60%" height={24} />
                      <Skeleton width="90%" height={18} className="mt-2" />
                    </div>
                  </Paper>
                ))
              : visibleItems.map((p) => (
                  <Paper
                    key={p.id}
                    className="rounded-2xl overflow-hidden bg-slate-800/60 border border-white/10 hover:shadow-lg transition-shadow"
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
          <div ref={sentinelRef} />
        </Box>
      </Container>
    </Box>
  );
}
