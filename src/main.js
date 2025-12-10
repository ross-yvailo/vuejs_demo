import './assets/main.css'
import { createApp } from 'vue'
// import App from './components/App_optionsAPI.vue' // Options API
// import App from './components/App_compositionAPI.vue' // Composition API
import App from './App.vue' 
import router from './router';

const app = createApp(App)

app.use(router)

app.mount('#app')
