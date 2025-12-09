
<!-- using Options API -->
<script>
  export default {    
    data() {
      return {
        name: 'Anthony Bicomong',
        // status: "online",
        status: "offline",
        tasks: [
          'Play Valorant',
          'Hanap eabab',
          'Buy new monitor',
          'Kenvue',
        ],
        link: "https://google.com",
      }
    },

    methods: {
      toggleStatus() {
        if (this.status === 'online') {
          this.status = 'offline';
        } 
        
        else if (this.status === 'offline') {
          this.status = 'online';
        }
      }
    }
  }
</script>

<template>
  <h1>Welcome, {{ name }}</h1>
  <p v-if="status === 'online'">Online</p>
  <p v-else-if="status === 'offline'">Offline</p>
  <p v-else>Offline</p>

  <h3>Task Lists</h3>
  <ul>
    <li v-for="task in tasks" :key="task">
        {{task}}
    </li>
  </ul> 

  <a v-bind:href="link"> Click to Googol</a>

  <button v-on:click="toggleStatus">Change Status</button>
</template>

<style scoped>
</style>