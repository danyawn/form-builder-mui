import React from "react";
import Stack, { StackProps } from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography, { TypographyProps } from "@mui/material/Typography";

type FieldRowCoreProps = {
  children: React.ReactNode;
  hidden_title?: boolean;
  title?: string | React.ReactNode;
  subtitle?: string | React.ReactNode;
  alignItems?: "center" | "flex-start" | "flex-end" | "baseline" | "stretch";
  justifyContent?:
    | "center"
    | "flex-start"
    | "flex-end"
    | "space-between"
    | "space-around"
    | "space-evenly";
  direction?: "row" | "column";
  required?: boolean;
  optional?: boolean;
  containerStyle?: StackProps["sx"];
} & TypographyProps;

const FieldRowCore = (props: FieldRowCoreProps) => {
  const {
    children,
    hidden_title,
    direction = "row",
    alignItems = "center",
    justifyContent = "flex-start",
    title,
    subtitle,
    required,
    optional,
    containerStyle,
    ...rest
  } = props;
  
  return (
    <Stack
      sx={{
        ...containerStyle,
      }}
      direction={direction}
      justifyContent={justifyContent}
      alignItems={alignItems}
      gap={3}
      width={"100%"}
    >
      {title && (
        <Stack>
          <Typography
            {...rest}
            variant={rest.variant || "body1"}
            {...(direction === "row" && {
              minWidth: "180px",
              width: "180px",
            })}
            sx={{
              paddingTop: alignItems === "flex-start" ? "10px" : "0px",
              overflowWrap: "break-word",
              visibility: hidden_title ? "hidden" : "visible",
              fontWeight: 500,
            }}
          >
            {title}
            {required && (
              <span
                style={{
                  color: "#d32f2f", // MUI error color
                }}
              >
                *
              </span>
            )}
            {optional && (
              <span
                style={{
                  color: "#1976d2", // MUI primary color
                }}
              >
                (optional)
              </span>
            )}
          </Typography>
          {subtitle &&
            (typeof subtitle === "string" ? (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            ) : (
              subtitle
            ))}
        </Stack>
      )}
      <Box
        width={"100%"}
        {...(direction === "row" && {
          maxWidth: "calc(100% - 192px)",
        })}
      >
        {children}
      </Box>
    </Stack>
  );
};

export default FieldRowCore;
