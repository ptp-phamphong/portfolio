"use client";

import { Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

/**
 * Must use next-themes, the same store as <Providers>. The old
 * @heroui/use-theme hook kept its own copy (localStorage "heroui-theme"), so
 * next-themes re-applied its default on every remount (locale switch, some
 * navigations) and the page snapped back to dark.
 * resolvedTheme is "light"/"dark" even while the stored choice is "system".
 */
export const ThemeSwitcher = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <motion.div
      animate={{ opacity: 1, scale: 1 }}
      initial={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
    >
      <Button
        isIconOnly
        aria-label="Toggle theme"
        className="text-foreground"
        variant="light"
        onPress={() => setTheme(isDark ? "light" : "dark")}
      >
        <Icon
          className="w-5 h-5"
          icon={isDark ? "lucide:sun" : "lucide:moon"}
        />
      </Button>
    </motion.div>
  );
};
