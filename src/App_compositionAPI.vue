
<!-- using Compositions API -->
<script setup>
    import { ref, computed, onMounted } from 'vue';

    const name = ref('Anthony Bicomong');
    const status = ref('online');
    const tasks = ref(['Play Valorant','Hanap eabab', 'Buy new monitor', 'Kenvue']);
    const newTask = ref('');

    // status changes on click depending on current status
    const toggleStatus = () => {
        if (status.value === 'online') {
            status.value = 'offline';
            console.log("Status: ", status.value);
        } 
        
        else if (status.value === 'offline') {
            status.value = 'online';
            console.log("Status: ", status.value);
        }
    } 

    // push the new input to the list of tasks, then set back to blank for newTask once pushed.
    const addTask = () => {

        if (newTask.value.trim() !== '' && !tasks.value.includes(newTask.value.trim())) {
            tasks.value.push(newTask.value);
            console.log("Task added: ", newTask.value);
            newTask.value = '';
        }
    }

    const removeTask = (index) => {
        tasks.value.splice(index, 1)
        console.log('Task removed: ', index)
        console.log('Task list: ', tasks.value)
        console.log('Remaining tasks: ', tasks.value.length)
    }

    const remainingTasks = computed(() => {
        return (tasks.value.length === 0) ? 'No tasks' : (tasks.value.length + ' tasks remaining');
    })

    // onMounted(async () => {
    //     try {
    //         const response = await fetch ('https://jsonplaceholder.typicode.com/todos');
    //         const data = await response.json();
    //         tasks.value= data.map((task) => task.title);
    //         console.log(data);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // })

    
    // no need for export and return (just implicit)
    
    
</script>


<template>
  <h1>Welcome, {{ name }}</h1>
  <p v-if="status === 'online'">Online</p>
  <p v-else-if="status === 'offline'">Offline</p>
  <p v-else>Offline</p>

  <form @submit.prevent="addTask"> 
    <label for="newTask">New Task: </label>
    <input type="text" id="newTask" name="newTask" v-model="newTask">
    <button type="submit">Add Task</button>
  </form>

  <h3>Task Lists</h3>

  <p>{{ remainingTasks }}</p>

  <ul>
    <li v-for="(task, index) in tasks" :key="task">
        <span>{{task}}, index {{ index }} <br></span>
        <button v-on:click="removeTask(index)">Remove</button>
    </li>
  </ul> 

  <button v-on:click="toggleStatus">Change Status</button>
</template>


<style scoped>
    li {
        margin-bottom: 10px;
    }
</style>