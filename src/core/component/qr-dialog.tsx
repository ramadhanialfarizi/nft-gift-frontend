import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";

import { QRCodeSVG } from "qrcode.react";
import { themeConfig } from "../theme-config";

export interface RoleDialogProps {
  walletAddress: string;
  open: boolean;
  onClose: () => void;
}

export default function QrDialog({
  walletAddress,
  open,
  onClose,
}: RoleDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      sx={{
        "& .MuiPaper-root": {
          bgcolor: themeConfig.colors.cardBgColors,
          color: themeConfig.colors.white,
          borderRadius: "30px",
          border: `1px solid ${themeConfig.colors.bgColors}`,
          minWidth: { xs: "90vw", sm: "400px" },
          backgroundImage: "none",
        },
      }}
    >
      <DialogTitle
        sx={{
          textAlign: "center",
          pb: 2,
          pt: 4,
          fontWeight: 700,
          fontSize: "1.5rem",
        }}
      >
        Your QR Code
      </DialogTitle>
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pb: 3,
        }}
      >
        <Box
          sx={{
            padding: "20px",
            backgroundColor: themeConfig.colors.white,
            borderRadius: "20px",
            display: "inline-block",
            boxShadow: "0 0 20px rgba(0,0,0,0.5)",
          }}
        >
          <QRCodeSVG
            value={walletAddress}
            size={220}
            bgColor={themeConfig.colors.white}
            fgColor={"#000000"}
            level="H"
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center", pb: 5, pt: 1 }}>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            color: themeConfig.colors.white,
            backgroundColor: themeConfig.colors.purple,
            "&:hover": {
              backgroundColor: themeConfig.colors.purple,
              opacity: 0.9,
            },
            borderRadius: "99px",
            fontWeight: 700,
            padding: "10px 48px",
            textTransform: "none",
            fontSize: "1rem",
            transition: "all 0.3s ease",
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
