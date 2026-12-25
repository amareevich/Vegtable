import { createTheme, Flex, ActionIcon, Badge } from "@mantine/core";
import classesActionIcon from "./scssModules/ActionIcon.module.scss";
import classesBadge from "./scssModules/Badge.module.scss";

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
        inner: {
          gap: "10px",
        },
      },
    },
    Badge: Badge.extend({
      defaultProps: {
        unstyled: true,
      },
      classNames: {
        root: classesBadge.badge,
      },
    }),
    Flex: Flex.extend({
      styles: {
        root: {
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          padding: "8px",
        },
      },
    }),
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
    ActionIcon: ActionIcon.extend({
      defaultProps: {
        unstyled: true,
      },
      classNames: {
        root: classesActionIcon.actionIcon,
      },
    }),
  },
});

export default theme;
