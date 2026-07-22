/**
 * CampusFix Logo Component
 * Reusable logo for authentication pages and navbar
 */

import React from "react";
import { Box, Typography } from "@mui/material";
import { Build } from "@mui/icons-material";

const Logo = ({ variant = "full", size = "md", color = "gradient" }) => {
  const sizes = {
    sm: { icon: 24, text: "1.25rem" },
    md: { icon: 32, text: "1.75rem" },
    lg: { icon: 40, text: "2.25rem" },
  };

  const iconSize = sizes[size]?.icon || 32;
  const textSize = sizes[size]?.text || "1.75rem";

  const getColor = () => {
    if (color === "gradient") {
      return {
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      };
    }
    return { color: "#1a1a2e" };
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
      }}
    >
      <Box
        sx={{
          width: iconSize + 8,
          height: iconSize + 8,
          borderRadius: 2,
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Build sx={{ color: "white", fontSize: iconSize * 0.7 }} />
      </Box>
      {variant !== "icon" && (
        <Typography
          variant="h4"
          sx={{
            ...getColor(),
            fontSize: textSize,
            fontWeight: 700,
            letterSpacing: "-0.5px",
          }}
        >
          CampusFix
        </Typography>
      )}
    </Box>
  );
};

export default Logo;