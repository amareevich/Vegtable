import clsx from "clsx";
import { Flex, type FlexProps } from "@mantine/core";
import type { ComponentPropsWithoutRef } from 'react';
import classes from "../scssModules/NavigationFlex.module.scss";

type MantineFlexProps = FlexProps & ComponentPropsWithoutRef<"div">;

export function NavigationFlex({
  className,
  ...props
}: MantineFlexProps) {
  return <Flex {...props} className={clsx(classes.navigationFlex)} />;
}