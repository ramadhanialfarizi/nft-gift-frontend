"use client";

import { AppBar, Typography } from "@mui/material";
import { themeConfig } from "../../core/theme-config";
import { Box } from "@mui/material";
import Image from "next/image";
import { useLandingPage } from "./hooks/use-landing-page";
import InputComponentV2 from "@/core/component/input-component-v2";
import UploadFileComponent from "@/core/component/upload-file-component";
import SubmitButtonComponent from "@/core/component/submit-button-component";
import ConnectWalletComponent from "@/core/component/connect-wallet-component";
import SplashPage from "../splash-page/splash-page";

export function LandingPage() {
  const {
    iconImg,
    methods,
    assetName,
    isSplashScreen,
    assetDescription,
    isConnectedWallet,
    handleConnectWalletStatus,
    handleAssetNameChange,
    handleAssetDescriptionChange,
    handleAssetImageChange,
  } = useLandingPage();

  if (isSplashScreen) {
    return <SplashPage />;
  }

  return (
    <>
      <AppBar
        sx={{
          backgroundColor: themeConfig.colors.bgColors,
          padding: "20px 30px",
          display: "flex",
          alignItems: "center",
          flexDirection: "row",
          gap: "20px",
        }}
      >
        <Image
          src={iconImg}
          alt="Stomatrade"
          width={200}
          height={60}
          priority
          style={{ width: "60px", height: "auto" }}
        />
        <Typography variant="h6" color="white">
          My NFT Gifts
        </Typography>
      </AppBar>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          padding: { xs: "100px 20px 40px", md: "121px" },
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <Box sx={{ height: 50 }} />
        <ConnectWalletComponent
          onConnectWalletStatus={handleConnectWalletStatus}
        />
        <Box sx={{ height: 100 }} />
        <Typography
          variant="h1"
          color={themeConfig.colors.white}
          sx={{ fontWeight: 700, fontSize: { xs: 16, sm: 18, md: 30 } }}
        >
          Mint Your NFT Assets To Get Free Gifts
        </Typography>
        <Box sx={{ height: 10 }} />
        <Typography
          variant="body1"
          color={themeConfig.colors.white}
          sx={{
            fontWeight: 400,
            fontSize: { xs: 16, sm: 18, md: 15 },
            textAlign: "center",
          }}
        >
          Minting your NFTs assets will help you reach a certain tier. Once the
          tier is reached, you are eligible to claim exclusive benefits.
        </Typography>
        <Box sx={{ height: 50 }} />
        <InputComponentV2
          title={"Asset Name"}
          description={"Please input asset name"}
          label={"Asset Name"}
          placeholder={"Input Asset Name..."}
          value={assetName}
          onChange={handleAssetNameChange}
        />
        <Box sx={{ height: 30 }} />
        <UploadFileComponent
          title={"Image"}
          description={"Please input asset image"}
          onCIDChange={handleAssetImageChange}
        />
        <Box sx={{ height: 30 }} />
        <InputComponentV2
          title={"Description"}
          description={"Please input asset description"}
          label={"Asset Description"}
          placeholder={"Input Asset Description..."}
          value={assetDescription}
          onChange={handleAssetDescriptionChange}
        />
        <Box sx={{ height: 30 }} />
        <SubmitButtonComponent
          title={"Upload Your Asset?"}
          disabled={!isConnectedWallet || !methods.formState.isValid}
          isLoading={false}
          description={"Press the right button to upload your asset"}
          onSubmit={() => {
            console.log("Upload clicked");
          }}
        />
      </Box>
    </>
  );
}
