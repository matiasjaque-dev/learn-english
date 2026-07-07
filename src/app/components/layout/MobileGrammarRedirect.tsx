"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useMediaQuery, useTheme } from "@mui/material";

/**
 * En mobile, redirige al módulo de gramática al entrar a la app (ruta raíz).
 * Decisión: sin flujo de login real, se aplica al cargar "/" en viewport mobile.
 */
export const MobileGrammarRedirect = () => {
  const router = useRouter();
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    if (isMobile && pathname === "/") {
      router.replace("/grammar");
    }
  }, [isMobile, pathname, router]);

  return null;
};
