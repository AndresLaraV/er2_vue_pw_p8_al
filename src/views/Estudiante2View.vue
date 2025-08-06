<template>
  <div class="estudiante2-view">
    <Estudiante2 />
  </div>
</template>

<script>
import Estudiante2 from '@/components/Estudiante2.vue'
export default {
  name: 'Estudiante2View',
  components: {
    Estudiante2
  }
}
</script>

<style scoped>
.estudiante2-view {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px 0;
}
</style>