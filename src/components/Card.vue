<script setup>
import { defineProps } from 'vue';

defineProps ({

    bg: {
        type: String,
        default: 'bg-gray-100'
    },

    heading: {
        type: String,
        default: 'Heading'
    },
    subeheading: {
        type: String,
        default: 'Subheading'
    },
    cta: {
        type: String,
        default: 'CTA'
    }

})
</script>

<!-- bg-gray-100 p-6 rounded-lg shadow-md -->
<template>
    <div v-bind:class="`${bg} p-6 rounded-lg shadow-md`">
        <slot> 
        </slot>
    </div>
</template>