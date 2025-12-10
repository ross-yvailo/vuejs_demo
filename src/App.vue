<!-- with Tailwind CSS setup-->
<!-- to install, do -> npm install -D tailwindcss@latest postcss autoprefixer -->
<!-- then do -> npx tailwindcss init -p -->

<script setup> 
    import Navbar from './components/Navbar.vue'
    import { RouterView } from 'vue-router'
</script>

<template>
    <Navbar />
    <RouterView />

</template>

<style>

</style>
