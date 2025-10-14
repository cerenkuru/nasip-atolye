import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import { I18nContext } from "../index";

export default function About() {
  const { t } = React.useContext(I18nContext);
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
              {t("about")}
            </Typography>
            <Stack spacing={1.5}>
              <Typography color="text.secondary">
                Nasip Atölye olarak modern, erişilebilir ve performanslı
                arayüzler tasarlayıp geliştiriyoruz. Tasarım sistemleri, React
                ve MUI ile ölçeklenebilir ürünler inşa ediyor, kullanıcı odaklı
                deneyimler sunuyoruz.
              </Typography>
              <Typography color="text.secondary">
                Ekibimiz, detaylara önem veren tasarımcılar ve mühendislerden
                oluşuyor. Yenilikçi yaklaşımlar, temiz kod ve sürdürülebilir
                mimarilerle projelerinizi bir üst seviyeye taşıyoruz.
              </Typography>
            </Stack>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
