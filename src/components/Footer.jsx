import React from "react";
import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ textAlign: "center", mt: 4, py: 2, bgcolor: "#f5f5f5" }}>
      <Typography variant="body2">© 2025 Climate Checker | Built with React & Redux</Typography>
    </Box>
  );
}
