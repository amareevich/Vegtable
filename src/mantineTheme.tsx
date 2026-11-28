import { createTheme } from "@mantine/core";

const theme = createTheme({
  breakpoints: {
    xs: "36em",
    sm: "44em",
    md: "62em",
    lg: "76em",
  },
  components: {
    Button: {
      styles: {
        root: {
          borderRadius: "8px",
          height: "auto",
          padding: "8px 16px",
        },
      },
    },
    Badge: {
      styles: {
        root: {
          background: "white",
          color: "black",
          height: "20px",
          width: "20px",
          fontSize: "12px",
          padding: 0,
          display: "inline-block",
          alignItems: "center",
          justifyContent: "center",
        },
      },
    },
    Flex: {
      styles: {
        root: {
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
        },
      },
    },
    Card: {
      styles: {
        root: {
          gap: "10px",
        },
      },
    },
    SimpleGrid: {
      styles: {
        root: {
          gridGap: "16px",
          padding: "24px 34px",
        },
      },
    },
    ActionIcon: {
      styles: {
        root: {
          borderRadius: "6px",
          backgroundColor: "#DEE2E6",
          padding: "8px",
        },
      },
    },
  },
});

export default theme;
