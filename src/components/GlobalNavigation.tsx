"use client";

import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Breadcrumbs,
} from "@mui/material";
import {
  Home as HomeIcon,
  Add as AddIcon,
  List as ListIcon,
} from "@mui/icons-material";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface GlobalNavigationProps {
  title?: string;
  showBreadcrumbs?: boolean;
  children?: React.ReactNode;
}

export default function GlobalNavigation({
  title = "Form Builder",
  showBreadcrumbs = true,
  children,
}: GlobalNavigationProps) {
  const pathname = usePathname();

  const getBreadcrumbs = () => {
    const segments = pathname.split("/").filter(Boolean);
    const breadcrumbs = [
      { label: "Home", href: "/", icon: <HomeIcon sx={{ fontSize: 16 }} /> },
    ];

    if (segments[0] === "forms") {
      breadcrumbs.push({
        label: "Forms",
        href: "/forms",
        icon: <ListIcon sx={{ fontSize: 16 }} />,
      });

      if (segments[1] === "new") {
        breadcrumbs.push({
          label: "Create New Form",
          href: "/forms/new",
          icon: <AddIcon sx={{ fontSize: 16 }} />,
        });
      } else if (segments[1] && segments[2]) {
        if (segments[2] === "fill") {
          breadcrumbs.push({ label: "Fill Form", href: pathname, icon: <></> });
        } else if (segments[2] === "results") {
          breadcrumbs.push({
            label: "Form Results",
            href: pathname,
            icon: <></>,
          });
        }
      }
    }

    return breadcrumbs;
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        paddingLeft: { xs: "24px", sm: "32px", md: "48px", lg: "64px" },
        paddingRight: { xs: "24px", sm: "32px", md: "48px", lg: "64px" },
        paddingTop: { xs: "16px", sm: "24px", md: "32px", lg: "48px" },
        paddingBottom: { xs: "16px", sm: "24px", md: "32px", lg: "48px" },
      }}
    >
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: "linear-gradient(135deg, #00695f 0%, #004d40 100%)",
          borderBottom: "1px solid",
          borderColor: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(10px)",
          paddingLeft: { xs: "24px", sm: "32px", md: "48px", lg: "64px" },
          paddingRight: { xs: "24px", sm: "32px", md: "48px", lg: "64px" },
        }}
      >
        <Toolbar
          sx={{
            px: 0,
            py: 2,
            minHeight: "72px",
            width: "100%",
          }}
        >
          <Link
            href="/"
            passHref
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                transition: "all 0.2s ease",
                borderRadius: 2,
                px: 2,
                py: 1,
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.1)",
                  transform: "translateY(-1px)",
                },
              }}
            >
              <Typography
                variant="h5"
                component="div"
                sx={{
                  fontWeight: 700,
                  background:
                    "linear-gradient(45deg, #ffffff 30%, #e3f2fd 90%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "-0.5px",
                }}
              >
                {title}
              </Typography>
            </Box>
          </Link>

          <Box
            sx={{
              display: "flex",
              gap: 3,
              ml: "auto",
              alignItems: "center",
            }}
          >
            <Link href="/forms" passHref>
              <Button
                color="inherit"
                startIcon={<ListIcon />}
                sx={{
                  textTransform: "none",
                  fontWeight: 500,
                  fontSize: "0.95rem",
                  px: 3,
                  py: 1.5,
                  borderRadius: 2,
                  transition: "all 0.2s ease",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.15)",
                    transform: "translateY(-1px)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  },
                }}
              >
                Forms
              </Button>
            </Link>
            <Link href="/forms/new" passHref>
              <Button
                color="inherit"
                startIcon={<AddIcon />}
                variant="outlined"
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  borderColor: "rgba(255,255,255,0.4)",
                  borderWidth: "2px",
                  backgroundColor: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    borderColor: "rgba(255,255,255,0.6)",
                    backgroundColor: "rgba(255,255,255,0.2)",
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                  },
                }}
              >
                New Form
              </Button>
            </Link>
          </Box>
        </Toolbar>
      </AppBar>

      {showBreadcrumbs && (
        <Box
          sx={{
            py: 4,
            px: { xs: "24px", sm: "32px", md: "48px", lg: "64px" },
            backgroundColor: "rgba(248, 250, 252, 0.8)",
            borderBottom: "1px solid",
            borderColor: "rgba(0,0,0,0.06)",
          }}
        >
          <Breadcrumbs
            aria-label="breadcrumb"
            sx={{
              "& .MuiBreadcrumbs-ol": {
                alignItems: "center",
              },
              "& .MuiBreadcrumbs-separator": {
                color: "rgba(0,0,0,0.4)",
                mx: 1,
              },
            }}
          >
            {getBreadcrumbs().map((breadcrumb, index) => (
              <Link
                key={breadcrumb.href}
                href={breadcrumb.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  textDecoration: "none",
                  fontWeight: index === getBreadcrumbs().length - 1 ? 600 : 500,
                  color:
                    index === getBreadcrumbs().length - 1
                      ? "rgba(0, 0, 0, 0.87)"
                      : "rgba(0, 0, 0, 0.6)",
                  cursor: "pointer",
                  padding: "6px 8px",
                  borderRadius: "6px",
                  transition: "all 0.2s ease",
                  fontSize: "0.9rem",
                }}
                onMouseEnter={(e) => {
                  if (index !== getBreadcrumbs().length - 1) {
                    e.currentTarget.style.textDecoration = "underline";
                    e.currentTarget.style.backgroundColor =
                      "rgba(0, 0, 0, 0.04)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (index !== getBreadcrumbs().length - 1) {
                    e.currentTarget.style.textDecoration = "none";
                    e.currentTarget.style.backgroundColor = "transparent";
                  }
                }}
              >
                {breadcrumb.icon}
                {breadcrumb.label}
              </Link>
            ))}
          </Breadcrumbs>
        </Box>
      )}

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {children}
      </Box>
    </Box>
  );
}
