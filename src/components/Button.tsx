import clsx from "clsx";
import { Button, type ButtonProps } from "@mantine/core";
import type { ComponentPropsWithoutRef } from 'react';
import classes from "../scssModules/Button.module.scss";

type MantineButtonProps = ButtonProps & ComponentPropsWithoutRef<"button">;

export function MenuButton({
  className,
  ...props
}: MantineButtonProps) {
  return <Button {...props} className={clsx(classes[`button--menu`])} />;
}

export function AddButton({
  className,
  ...props
}: MantineButtonProps) {
  return <Button {...props} className={clsx(classes[`button--add`])} />;
}