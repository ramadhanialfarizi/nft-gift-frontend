import { LoadingScreen } from "@/core/component/loading-component";
import { imageConfig } from "@/core/image-config";
import { themeConfig } from "@/core/theme-config";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { useMemo } from "react";

export default function SplashPage() {
  const iconImg = useMemo(() => {
    return imageConfig.icon.brandIcon;
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Image src={iconImg} alt="Stomatrade" width={150} height={150} />
        <Box sx={{ height: 20 }} />
        <LoadingScreen
          primaryBgActive={true}
          sx={{
            paddingTop: "20px",
            paddingBottom: "20px",
          }}
        />
      </Box>
    </Box>
  );
}
