import { Box, Card, Typography } from "@mui/material";
import { themeConfig } from "../theme-config";
import { LoadingScreen } from "./loading-component";
import { useState } from "react";
import { toast } from "sonner";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { UploadFileRequestModel } from "@/repository/upload-file/model/upload-file-model";
import UploadFileRepository from "@/repository/upload-file/upload-file-reposiory";

type UploadFileComponentProps = {
  title?: string;
  description?: string;
  onCIDChange: (cid: string) => void;
};

export default function UploadFileComponent({
  title,
  description,
  onCIDChange,
}: UploadFileComponentProps) {
  const theme = themeConfig;
  const [isLoading, setLoading] = useState<boolean>(false);

  const [file, setFile] = useState<File | null>(null);

  const handleFile = (file: File) => {
    setFile(file);
    submitToPinata(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const submitToPinata = async (file: File) => {
    setLoading(true);

    try {
      const data: UploadFileRequestModel = {
        file: file,
      };

      const response = await UploadFileRepository(data);

      onCIDChange(response.cid);
    } catch (error) {
      toast.error(`Submit failed: ${error}`, {
        position: "top-center",
        style: {
          width: "600px",
          left: "50%",
          right: "50%",
          transform: "translate(-50%)",
          display: "flex",
          alignItems: "center",
        },
      });
    }

    setLoading(false);
  };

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
      <Typography
        variant="h1"
        sx={{
          fontWeight: 700,
          fontSize: { xs: 16, sm: 18, md: 25 },
          color: theme.colors.white,
        }}
      >
        {title ?? "Title"}
      </Typography>
      <Box sx={{ height: 10 }} />
      <Typography
        variant="body1"
        sx={{
          fontSize: { xs: 16, sm: 18, md: 15 },
          color: theme.colors.BgColorsSecondary,
          fontWeight: 600,
        }}
      >
        {description ?? "Description"}
      </Typography>
      <Box sx={{ height: 30 }} />
      <label>
        <Box
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          sx={{
            border: `2px dashed ${theme.colors.purple}`,
            borderRadius: 3,
            p: 6,
            textAlign: "center",
            cursor: "pointer",
            backgroundColor: "#0b0f0c",
            color: "#fff",
            transition: "0.3s",
            "&:hover": {
              backgroundColor: "#111",
            },
          }}
        >
          {isLoading === true ? (
            <LoadingScreen
              primaryBgActive={true}
              sx={{
                paddingTop: "20px",
                paddingBottom: "20px",
              }}
            />
          ) : (
            <>
              {/* Hidden input */}
              <input
                hidden
                type="file"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    handleFile(e.target.files[0]);
                  }
                }}
              />

              {/* Icon */}
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  backgroundColor: themeConfig.colors.purple,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 2,
                }}
              >
                <CloudUploadIcon />
              </Box>

              {/* Text */}
              <Typography sx={{ fontWeight: 500 }}>
                Click to upload or drag and drop
              </Typography>

              <Typography variant="body2" color="gray" sx={{ mt: 1 }}>
                SVG, PNG, JPG or GIF (max. 800x400px)
              </Typography>

              {/* Preview */}
              {file && (
                <Box
                  sx={{
                    mt: 3,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="body2">{file.name}</Typography>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={URL.createObjectURL(file)}
                    alt="preview"
                    style={{ marginTop: 10, maxWidth: "100%", maxHeight: 200 }}
                  />
                </Box>
              )}
            </>
          )}
        </Box>
      </label>
    </Card>
  );
}
