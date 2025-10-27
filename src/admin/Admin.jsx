import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db, storage, auth } from "../firebaseConfig.ts";

const AdminApp = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: "grid",
          placeItems: "center",
          height: "100vh",
          color: "white",
          backgroundColor: "#0f172a",
        }}
      >
        <Typography>Yükleniyor...</Typography>
      </Box>
    );
  }

  return (
    <Box className="relative min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 tech-grid opacity-30" />

      <Container
        className="relative container-contained"
        sx={{ py: { xs: 8, md: 12 } }}
      >
        <Box sx={{ display: "grid", placeItems: "center", minHeight: "40vh" }}>
          <Paper
            variant="outlined"
            className="rounded-lg bg-slate-800/60"
            sx={{
              borderColor: "#7dd3fc",
              p: { xs: 3, md: 5 },
              width: "100%",
              maxWidth: 800,
            }}
          >
            {user ? <AdminPanel user={user} /> : <LoginForm />}
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

// ------------------ LOGIN FORM ------------------
const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError("Giriş başarısız. E-posta veya şifre yanlış olabilir.");
    }
  };

  return (
    <Stack spacing={3}>
      <Typography
        variant="h6"
        sx={{ fontWeight: 800, fontSize: "1.25rem" }}
        className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent"
      >
        Admin Girişi
      </Typography>

      <Typography color="text.secondary" sx={{ fontSize: "0.9rem" }}>
        Yönetici paneline erişmek için giriş yapın.
      </Typography>

      <form onSubmit={handleLogin}>
        <Stack spacing={2}>
          <TextField
            label="E-posta"
            type="email"
            fullWidth
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{ sx: { fontSize: "0.9rem" } }}
            InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
          />
          <TextField
            label="Şifre"
            type="password"
            fullWidth
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{ sx: { fontSize: "0.9rem" } }}
            InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
          />
        </Stack>

        <Stack direction="row" justifyContent="flex-end" spacing={2} mt={3}>
          <Button
            variant="contained"
            color="primary"
            type="submit"
            sx={{
              fontSize: "0.85rem",
              px: 3,
              py: 1,
              color: "white",
            }}
          >
            Giriş Yap
          </Button>
        </Stack>

        {error && (
          <Typography sx={{ mt: 2, color: "red", fontSize: "0.85rem" }}>
            {error}
          </Typography>
        )}
      </form>
    </Stack>
  );
};

// ------------------ ADMIN PANEL ------------------
const AdminPanel = ({ user }) => {
  return (
    <Stack spacing={4}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 1 }}
      >
        <Typography
          variant="h6"
          sx={{ fontWeight: 700 }}
          className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent"
        >
          Hoş geldiniz, {user.email}
        </Typography>

        <Button
          variant="outlined"
          color="error"
          onClick={() => signOut(auth)}
          sx={{ fontSize: "0.85rem" }}
        >
          Çıkış Yap
        </Button>
      </Stack>

      <ProductManager />
      <ProductList />
    </Stack>
  );
};

// ------------------ ÜRÜN EKLEME ------------------
const ProductManager = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !file || !description) {
      setMessage("⚠️ Lütfen tüm alanları doldurun.");
      return;
    }

    setUploading(true);
    setMessage("⏳ Yükleniyor...");

    try {
      const storageRef = ref(storage, `products/${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const imageUrl = await getDownloadURL(snapshot.ref);

      await addDoc(collection(db, "products"), {
        name,
        description,
        imageUrl,
        createdAt: new Date(),
      });

      setMessage("✅ Ürün başarıyla eklendi!");
      setName("");
      setDescription("");
      setFile(null);
    } catch (err) {
      setMessage("❌ Hata: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Paper
      variant="outlined"
      className="rounded-lg bg-slate-800/40"
      sx={{
        borderColor: "#38bdf8",
        p: { xs: 3, md: 4 },
      }}
    >
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
        Yeni Ürün Ekle
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Ürün Adı"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            required
            InputProps={{ sx: { fontSize: "0.9rem" } }}
            InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
          />
          <TextField
            label="Açıklama"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={3}
            required
            InputProps={{ sx: { fontSize: "0.9rem" } }}
            InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
          />
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0])}
            required
            style={{ color: "#ddd", fontSize: "0.85rem" }}
          />
        </Stack>

        <Stack direction="row" justifyContent="flex-end" spacing={2} mt={3}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={uploading}
            sx={{ fontSize: "0.85rem", px: 3, py: 1 }}
          >
            {uploading ? "Yükleniyor..." : "Kaydet"}
          </Button>
        </Stack>

        {message && (
          <Typography
            sx={{
              mt: 2,
              color: message.startsWith("✅") ? "lightgreen" : "orange",
              fontSize: "0.85rem",
            }}
          >
            {message}
          </Typography>
        )}
      </form>
    </Paper>
  );
};

// ------------------ ÜRÜN LİSTESİ ------------------
const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const productsCollection = collection(db, "products");
      const querySnapshot = await getDocs(productsCollection);
      const productsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(productsData);
    } catch (err) {
      console.error("Ürünler çekilirken hata:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Paper
      variant="outlined"
      className="rounded-lg bg-slate-800/40"
      sx={{ borderColor: "#38bdf8", p: { xs: 3, md: 4 }, mt: 4 }}
    >
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
        Ürün Listesi ({products.length})
      </Typography>

      {loading ? (
        <Typography sx={{ color: "gray" }}>Yükleniyor...</Typography>
      ) : products.length > 0 ? (
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          }}
        >
          {products.map((p) => (
            <Paper
              key={p.id}
              className="bg-slate-900/50"
              sx={{
                p: 2,
                borderColor: "#1e3a8a",
                borderWidth: 1,
                borderStyle: "solid",
              }}
            >
              <img
                src={p.imageUrl}
                alt={p.name}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "6px",
                  marginBottom: "10px",
                }}
              />
              <Typography variant="subtitle2">{p.name}</Typography>
              <Typography sx={{ fontSize: "0.75rem", color: "gray", mt: 0.5 }}>
                ID: {p.id}
              </Typography>
            </Paper>
          ))}
        </Box>
      ) : (
        <Typography>Henüz ürün eklenmemiş.</Typography>
      )}
    </Paper>
  );
};

export default AdminApp;
