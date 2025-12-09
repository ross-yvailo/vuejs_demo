<!-- with Tailwind CSS setup-->
<!-- to install, do -> npm install -D tailwindcss@latest postcss autoprefixer -->
<!-- then do -> npx tailwindcss init -p -->

<script setup> 
    import Navbar from './components/Navbar.vue'
    import Hero from './components/Hero.vue'
    import HomeCards from './components/HomeCards.vue'
    import JobListings from './components/JobListings.vue'
</script>

<template>
    <Navbar />
        <!-- pass props to Hero component -->
    <Hero title="Become an Anthony Bicomong" subtitle="Find the Bicomong ng buhay mo"/>
    <HomeCards />
    <JobListings />


</template>

<style>

</style>
