"use client";
import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";
import {
  Translate,
  MenuBook,
  FitnessCenter,
  Dashboard,
} from "@mui/icons-material";
import { useRouter, usePathname } from "next/navigation";
const DRAWER_WIDTH = 260;
const NAV_ITEMS = [
  { text: "Dashboard", icon: <Dashboard />, path: "/" },
  { text: "Vocabulary Builder", icon: <Translate />, path: "/vocabulary" },
  { text: "Grammar Capsules", icon: <MenuBook />, path: "/grammar" },
  { text: "Quick Challenges", icon: <FitnessCenter />, path: "/challenges" },
];
export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          backgroundColor: "background.paper",
          borderRight: "1px solid #334155",
        },
      }}
    >
      <Box sx={{ p: 3, borderBottom: "1px solid #334155" }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, color: "primary.main" }}
        >
          LingoCoach AI
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          v1.0.0 - MVP Dev
        </Typography>
      </Box>
      <List sx={{ px: 2, py: 2 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => router.push(item.path)}
                sx={{
                  borderRadius: 2,
                  backgroundColor: isActive
                    ? "rgba(99, 102, 241, 0.12)"
                    : "transparent",
                  color: isActive ? "primary.main" : "text.primary",
                  "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.04)" },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? "primary.main" : "text.secondary",
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  slotProps={{
                    primary: {
                      sx: {
                        fontSize: "14px",
                        fontWeight: 600,
                      },
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
}
