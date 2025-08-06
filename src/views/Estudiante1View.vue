<template>
  <div class="estudiante1-view">
    <Estudiante1 />
  </div>
</template>

<script>
import Estudiante1 from '@/components/Estudiante1.vue'
export default {
  name: 'Estudiante1View',
  components: {
    Estudiante1
  }
}
</script>

<style scoped>
.estudiante1-view {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px 0;
}
</style>