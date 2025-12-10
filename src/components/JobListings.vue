<script setup>
    import JobListing from './JobListing.vue';
    import { ref, defineProps } from 'vue';
    import jobData from '../jobs.json';

    const props = defineProps({
        defaultLimit: {
            type: Number,
            default: 6
        },
        showButton: {
            type: Boolean,
            default: false
        }
    });

    const jobs = ref(jobData.jobs);
    const visibleCount = ref(props.defaultLimit);
    const showingAll = ref(false);

    const toggleVisibleJobs = () => {
        if (showingAll.value) {
            visibleCount.value = props.defaultLimit;
        } else {
            visibleCount.value = jobs.value.length;
        }

        showingAll.value = !showingAll.value;
    };

</script>

<template>

    <section class="bg-blue-50 px-4 py-10"> 
        <div class="container-xl lg:container m-auto">
            <h2 class="text-3xl font-bold text-green-500 mb-6 text-center">
                Browse Jobs
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <JobListing v-for="job in jobs.slice(0, visibleCount)" :key="job.id" :job="job"/>
            </div>
        </div>
    </section>

    <section v-if="showButton" class="m-auto max-w-lg my-10 px-6">
        <button @click="toggleVisibleJobs" class="w-full bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700">
            {{ showingAll ? 'See Less' : 'View All Jobs' }}
        </button>
    </section>
   
</template>