import { styled } from "@mui/material/styles";

import {
  LinearProgress,
  LinearProgressProps,
  Portal,
  SxProps,
} from "@mui/material";
import { Theme } from "@mui/material/styles";
import { Fragment } from "react/jsx-runtime";
import { themeConfig } from "../theme-config";

export type LoadingScreenProps = React.ComponentProps<"div"> & {
  portal?: boolean;
  primaryBgActive?: boolean;
  sx?: SxProps<Theme>;
  slots?: {
    progress?: React.ReactNode;
  };
  slotsProps?: {
    progress?: LinearProgressProps;
  };
};

export function LoadingScreen({
  portal,
  slots,
  slotsProps,
  sx,
  primaryBgActive,
  ...other
}: LoadingScreenProps) {
  const PortalWrapper = portal ? Portal : Fragment;

  return (
    <PortalWrapper>
      <LoadingContent sx={sx} {...other}>
        {slots?.progress ?? (
          <LinearProgress
            sx={[
              {
                width: 1,
                maxWidth: 360,
                backgroundColor: primaryBgActive
                  ? themeConfig.colors.bgColors
                  : themeConfig.colors.purple,
                "& .MuiLinearProgress-bar": {
                  backgroundColor: themeConfig.colors.purple,
                },
              },
              ...(Array.isArray(slotsProps?.progress?.sx)
                ? slotsProps.progress.sx
                : [slotsProps?.progress?.sx]),
            ]}
            {...slotsProps?.progress}
          />
        )}
      </LoadingContent>
    </PortalWrapper>
  );
}

const LoadingContent = styled("div")(({ theme }) => ({
  flexGrow: 1,
  width: "100%",
  display: "flex",
  minHeight: "100%",
  alignItems: "center",
  justifyContent: "center",
  paddingLeft: theme.spacing(5),
  paddingRight: theme.spacing(5),
}));
