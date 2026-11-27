import { createApp } from 'vue';
import BorderBeam from './BorderBeam.vue';
import './style.css';

const mount = document.getElementById('inspira-connection');
if (mount) createApp(BorderBeam).mount(mount);
