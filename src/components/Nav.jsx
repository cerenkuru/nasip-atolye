import {
  Toolbar,
  Box,
  Button,
  Typography,
  Container,
  Divider,
} from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";

export default function Nav() {
  const { pathname } = useLocation();

  const navItems = [
    { label: "Ana sayfa", to: "/anasayfa" },
    { label: "Ürünlerimiz", to: "/urunlerimiz" },
    { label: "Blog", to: "/blog" },
    { label: "İletişim", to: "/iletisim" },
  ];

  return (
    <Container maxWidth="7xl" className="!bg-white">
      <Toolbar
        disableGutters
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          minHeight: "100px",
          py: 3,
          px: { xs: 2, md: 6 },
        }}
      >
        {/* LOGO - sol */}
        <Typography
          component={RouterLink}
          to="/"
          variant="h5"
          noWrap
          sx={{
            fontWeight: 800,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            background: "linear-gradient(to right, #ea580c, #f97316, #fbbf24)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: { xs: "1.25rem", md: "2rem" },
            ml: { xs: 1, md: 2 },
          }}
          className="select-none"
        >
          Nasip Atölye
        </Typography>

        {/* NAV ITEMS */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            whiteSpace: "nowrap",
            mr: { xs: 1, md: 2 },
          }}
        >
          {navItems.map((item, idx) => {
            const isActive =
              pathname === item.to ||
              (item.to === "/urunlerimiz" && pathname.startsWith("/urun/"));

            return (
              <Button
                key={idx}
                component={RouterLink}
                to={item.to}
                disableRipple
                sx={{
                  px: { xs: 1.5, md: 2 },
                  py: 0.8,
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  borderRadius: "9999px",
                  backgroundColor: isActive ? "#f97316" : "transparent",
                  color: isActive ? "#fff" : "#f97316",
                  textTransform: "none",
                  boxShadow: isActive
                    ? "0 6px 18px rgba(249,115,22,0.12)"
                    : "none",
                  "&:hover": {
                    backgroundColor: isActive ? "#fb923c" : "#ffedd5",
                    color: isActive ? "#fff" : "#f97316",
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>
      </Toolbar>
      <Divider
        sx={{
          height: "2px",
          border: "none",
          width: "100%",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        }}
      />
    </Container>
  );
}
