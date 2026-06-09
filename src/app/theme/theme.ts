import { createTheme } from "@mui/material/styles";

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#6366f1", // Indigo moderno (Color de acento principal)
    },
    secondary: {
      main: "#06b6d4", // Cyan (Para éxitos, detalles o racha de días)
    },
    background: {
      default: "#0f172a", // Gris pizarra ultra oscuro (Fondo de la app)
      paper: "#1e293b", // Gris un poco más claro (Para el Sidebar y Tarjetas)
    },
    text: {
      primary: "#f8fafc", // Blanco hueso (No encandila)
      secondary: "#94a3b8", // Gris suave para descripciones
    },
  },
  typography: {
    fontFamily: "var(--font-inter), Inter, sans-serif", // Tipografía limpia y Pro
    button: {
      textTransform: "none", // Quita las mayúsculas forzadas de los botones de MUI
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12, // Bordes redondeados modernos para tarjetas y botones
  },
});
