<script setup>
    import Hero from '@/components/Hero.vue'
    import HomeCards from '@/components/HomeCards.vue'
    import JobListings from '@/components/JobListings.vue'
</script>

<template>
    <!-- pass props to Hero component -->
    <Hero title="Become an Anthony Bicomong" subtitle="Find the Bicomong ng buhay mo"/>
    <HomeCards />
    <JobListings :defaultLimit="3" :showButton="true" />
</template>