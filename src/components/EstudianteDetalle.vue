<template>
  <div v-if="showModal" class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>Información del Estudiante</h3>
        <button class="close-btn" @click="closeModal">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label>Nombre:</label>
          <span>{{ estudiante.nombre || "N/A" }}</span>
        </div>
        <div class="form-group">
          <label>Apellido:</label>
          <span>{{ estudiante.apellido || "N/A" }}</span>
        </div>
        <div class="form-group">
          <label>Cédula:</label>
          <span>{{ estudiante.cedula || "N/A" }}</span>
        </div>
        <div class="form-group">
          <label>Fecha de Nacimiento:</label>
          <span>{{ estudiante.fechaNacimiento || "N/A" }}</span>
        </div>
        <div class="form-group">
          <label>Género:</label>
          <span>{{ estudiante.genero === 'M' ? 'Masculino' : estudiante.genero === 'F' ? 'Femenino' : 'N/A' }}</span>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-close" @click="closeModal">Cerrar</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "EstudianteDetalle",
  props: {
    estudiante: {
      type: Object,
      default: () => ({}),
    },
    showModal: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    closeModal() {
      this.$emit("close");
    },
  },
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #eee;
}

.modal-header h3 {
  margin: 0;
  color: #2c3e50;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #666;
}

.modal-body {
  padding: 20px;
}

.form-group {
  display: flex;
  margin-bottom: 15px;
  align-items: center;
}

.form-group label {
  font-weight: bold;
  width: 150px;
  color: #2c3e50;
  margin-right: 10px;
}

.form-group span {
  flex: 1;
  padding: 8px;
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 4px;
}

.modal-footer {
  padding: 20px;
  border-top: 1px solid #eee;
  text-align: right;
}

.btn-close {
  background-color: #6c757d;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn-close:hover {
  background-color: #5a6268;
}
</style>

<style>
</style>