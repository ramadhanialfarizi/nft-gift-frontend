import { Box, Card, TextField, Typography } from "@mui/material";
import { HTMLInputTypeAttribute } from "react";
import { themeConfig } from "../theme-config";

type InputComponentV2Props = {
  title: string;
  description: string;
  label: string;
  placeholder: string;
  value: string;
  inputType?: HTMLInputTypeAttribute | undefined;
  onChange: (value: string) => void;
  rightButton?: React.ReactNode;
};

export default function InputComponentV2({
  title,
  description,
  label,
  placeholder,
  value,
  inputType,
  onChange,
}: InputComponentV2Props) {
  const theme = themeConfig;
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
          fontWeight: 600,
          fontSize: { xs: 16, sm: 18, md: 15 },
          color: theme.colors.BgColorsSecondary,
        }}
      >
        {description ?? "Description"}
      </Typography>
      <Box sx={{ height: 30 }} />
      <TextField
        id={label}
        type={inputType ?? "text"}
        label={label ?? "Input label"}
        placeholder={placeholder ?? "Input placeholder"}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        variant="outlined"
        sx={{
          minWidth: "100%",
          "& .MuiOutlinedInput-root": {
            backgroundColor: theme.colors.bgColors,
            borderRadius: "25px",
            "&:hover fieldset": {
              borderColor: theme.colors.purple,
            },
            "&.Mui-focused fieldset": {
              borderColor: theme.colors.purple,
            },
          },
          "& .MuiInputLabel-root": {
            color: "gray",
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: theme.colors.white,
          },
          "& .MuiInputBase-input::placeholder": {
            color: theme.colors.bgColors,
          },
          "& .MuiInputBase-input": {
            color: theme.colors.white,
          },
        }}
      />
    </Card>
  );
}
