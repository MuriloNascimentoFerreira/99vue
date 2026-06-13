<script setup lang="ts">
import MenuItem from "./MenuItem.vue";
</script>

<template>
  <nav class="flex flex-col">
    <MenuItem label="Início" to="/" />
    <MenuItem label="Exemplo: contador local" to="/examples/counter" />
    <MenuItem label="Exemplo: contador Pinia" to="/examples/counter/pinia" />
  </nav>
</template>
