import { Box, Button, Card, Typography } from "@mui/material";
import { themeConfig } from "../theme-config";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useEffect, useMemo, useState } from "react";
import { imageConfig } from "../image-config";
import Image from "next/image";
import { useAccount } from "wagmi";
import QrDialog from "./qr-dialog";
import QrCodeIcon from "@mui/icons-material/QrCode";

type ConnectWalletComponentProps = {
  onConnectWalletStatus: (connectedStatus: boolean) => void;
};

export default function ConnectWalletComponent({
  onConnectWalletStatus,
}: ConnectWalletComponentProps) {
  const theme = themeConfig;

  const { isConnected, address } = useAccount();
  const [isQrOpen, setIsQrOpen] = useState(false);

  useEffect(() => {
    onConnectWalletStatus(isConnected);
  }, [isConnected, onConnectWalletStatus]);

  const handleOpenQrCode = () => {
    setIsQrOpen(true);
  };

  const closeQrCode = () => {
    setIsQrOpen(false);
  };

  const profileImg = useMemo(() => {
    return imageConfig.icon.profile;
  }, []);

  return (
    <Card
      sx={{
        bgcolor: theme.colors.cardBgColors,
        borderRadius: "30px",
        border: "1px solid",
        borderColor: theme.colors.bgColors,
        width: "100%",
        maxWidth: "1000px",
        padding: { xs: "25px 20px", sm: "35px" },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          gap: { xs: 3, sm: 0 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            width: "100%",
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontWeight: 700,
              fontSize: { xs: 16, sm: 18, md: 25 },
              color: theme.colors.white,
            }}
          >
            {"Connect Your Wallet"}
          </Typography>
        </Box>
        <ConnectButton.Custom>
          {({
            account,
            chain,
            openAccountModal,
            openConnectModal,
            openChainModal,
            mounted,
          }) => {
            const ready = mounted;
            const connected = ready && account && chain;

            return (
              <Box
                {...(!ready && {
                  "aria-hidden": true,
                  sx: {
                    opacity: 0,
                    pointerEvents: "none",
                    userSelect: "none",
                  },
                })}
              >
                {(() => {
                  if (!connected) {
                    return (
                      <Button
                        onClick={openConnectModal}
                        variant="outlined"
                        sx={{
                          width: { xs: "100%", sm: "200px" },
                          borderRadius: "9999px",
                          borderColor: theme.colors.purple,
                          color: theme.colors.purple,
                          fontWeight: 600,
                          textTransform: "none",
                          fontSize: { xs: "0.85rem", md: "0.95rem" },
                          py: { xs: "8px", md: "9px" },
                          "&:hover": {
                            backgroundColor: theme.colors.purple,
                            borderColor: theme.colors.purple,
                            color: theme.colors.white,
                          },
                          transition: "all 0.3s",
                        }}
                      >
                        Connect Wallet
                      </Button>
                    );
                  }

                  if (chain.unsupported) {
                    return (
                      <Button
                        onClick={openChainModal}
                        variant="outlined"
                        color="error"
                        sx={{
                          width: { xs: "100%", sm: "200px" },
                          borderRadius: "9999px",
                          fontWeight: 600,
                          textTransform: "none",
                          py: { xs: "8px", md: "9px" },
                        }}
                      >
                        Wrong Network
                      </Button>
                    );
                  }

                  return (
                    <Box sx={{ display: "flex", gap: 2 }}>
                      <Button
                        onClick={openAccountModal}
                        variant="outlined"
                        sx={{
                          width: { xs: "100%", sm: "200px" },
                          borderRadius: "9999px",
                          borderColor: theme.colors.purple,
                          color: theme.colors.purple,
                          fontWeight: 600,
                          textTransform: "none",
                          fontSize: { xs: "0.85rem", md: "0.95rem" },
                          py: { xs: "8px", md: "9px" },
                          "&:hover": {
                            backgroundColor: theme.colors.purple,
                            borderColor: theme.colors.purple,
                            color: theme.colors.white,
                          },
                          transition: "all 0.3s",
                        }}
                      >
                        {/* {account.displayName}
                        {account.displayBalance
                          ? ` (${account.displayBalance})`
                          : ""} */}
                        Disconnect Wallet
                      </Button>
                    </Box>
                  );
                })()}
              </Box>
            );
          }}
        </ConnectButton.Custom>
      </Box>

      {isConnected ? (
        <>
          <Box sx={{ height: 30 }} />
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "center" },
              gap: { xs: 3, sm: 0 },
            }}
          >
            <Image
              src={profileImg}
              alt="Profile"
              width={100}
              height={100}
              priority
              style={{ borderRadius: "12px" }}
            />

            <Box sx={{ width: 30 }} />

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                width: "100%",
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: 16, sm: 18, md: 17 },
                  color: theme.colors.white,
                }}
              >
                Your Address
              </Typography>
              <Box sx={{ height: 10 }} />
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 400,
                  fontSize: { xs: 16, sm: 18, md: 15 },
                  color: theme.colors.BgColorsSecondary,
                }}
              >
                {address}
              </Typography>
            </Box>

            <Box
              onClick={handleOpenQrCode}
              sx={{
                background: theme.colors.bgColors,
                border: `1px solid ${theme.colors.BgColorsSecondary}`,
                borderRadius: "50%",
                padding: "16px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                flexShrink: 0,
                "&:hover": {
                  borderColor: theme.colors.purple,
                  boxShadow: `0 0 16px rgba(181, 0, 178, 0.2)`,
                },
                "&:active": {
                  transform: "scale(0.93)",
                },
              }}
            >
              <QrCodeIcon
                sx={{
                  color: theme.colors.white,
                  fontSize: 24,
                }}
              />
            </Box>
          </Box>
        </>
      ) : (
        <></>
      )}

      <QrDialog
        walletAddress={address ?? ""}
        open={isQrOpen}
        onClose={closeQrCode}
      />
    </Card>
  );
}
