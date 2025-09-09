<script setup lang="ts">
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

import themeToggle from '@/components/themeToggle.vue'
</script>

<template>
  <NavigationMenu>
    <NavigationMenuList class="flex justify-betweenpx-8">
      <NavigationMenuItem>
        <NavigationMenuLink :class="navigationMenuTriggerStyle()">
          <RouterLink to="/">
            <img
              src="https://www.reka-ui.com/logo.svg"
              alt="Clickable image leading to home the page"
              class="h-12 w-12"
            />
          </RouterLink>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink :class="navigationMenuTriggerStyle()">
          <RouterLink to="/about"> About </RouterLink>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink :class="navigationMenuTriggerStyle()">
          <RouterLink to="/saved-trip"> Saved Trip </RouterLink>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <themeToggle />
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</template>
