import { Box, Button, Card, Typography } from "@mui/material";
import { themeConfig } from "../theme-config";
import { LoadingScreen } from "./loading-component";

type SubmitButtonComponentProps = {
  title?: string;
  description?: string;
  onSubmit?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
};

export default function SubmitButtonComponent({
  title,
  description,
  onSubmit,
  disabled,
  isLoading,
}: SubmitButtonComponentProps) {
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
      {isLoading === true ? (
        <LoadingScreen
          primaryBgActive={true}
          sx={{
            paddingTop: "20px",
            paddingBottom: "20px",
          }}
        />
      ) : (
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
              {title ?? "Submit Your Profile?"}
            </Typography>
            <Box sx={{ height: 10 }} />
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: 16, sm: 18, md: 15 },
                fontWeight: 600,
                color: theme.colors.BgColorsSecondary,
              }}
            >
              {description ?? "Press the right button to submit your profile"}
            </Typography>
          </Box>
          <Button
            onClick={onSubmit}
            variant="outlined"
            disabled={disabled ?? false}
            sx={{
              width: { xs: "100%", sm: "200px" },
              borderRadius: "9999px",
              borderColor: "var(--primary-colors)",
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
              "&.Mui-disabled": {
                color: theme.colors.BgColorsSecondary,
                borderColor: theme.colors.BgColorsSecondary,
              },
              transition: "all 0.3s",
            }}
          >
            Submit
          </Button>
        </Box>
      )}
    </Card>
  );
}
