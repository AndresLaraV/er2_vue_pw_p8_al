<template>
  <div class="container">
    <h2>Consultar Estudiantes</h2>
    <button class="btn-consultar" @click="fetchStudents">Consultar</button>

    <div v-if="!students.length && mensaje === ''" class="no-data">
      Haz clic en "Consultar" 
    </div>

    <!-- Tabla para desktop -->
    <div v-if="students.length" class="table-container">
      <table class="desktop-table">
        <thead>
          <tr>
            <th>Cédula</th>
            <th>Nombre</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in students" :key="student.cedula">
            <td>{{ student.cedula }}</td>
            <td>{{ student.nombre }}</td>
            <td>
              <button
                class="btn-visualizar"
                @click="consultarEstudiantesCedulaFachada(student.cedula)"
              >
                Visualizar
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Cards para móviles -->
      <div class="mobile-cards">
        <div
          v-for="student in students"
          :key="student.cedula"
          class="student-card"
        >
          <div class="card-info">
            <div class="info-row">
              <span class="label">Cédula:</span>
              <span class="value">{{ student.cedula }}</span>
            </div>
            <div class="info-row">
              <span class="label">Nombre:</span>
              <span class="value">{{ student.nombre }}</span>
            </div>
          </div>
          <div class="card-actions">
            <button
              class="btn-visualizar"
              @click="consultarEstudiantesCedulaFachada(student.cedula)" > Visualizar</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="mensaje" class="message" :style="{ color: mensajeColor }">
      {{ mensaje }}
    </div>
    <div v-if="deleteMessage" class="message">
      {{ deleteMessage }}
    </div>

    <!-- Sección de detalle del estudiante seleccionado con labels -->
    <div
      v-if="selectedEstudiante && Object.keys(selectedEstudiante).length > 0"
      class="detail-section"
    >
      <h3>Detalle del Estudiante</h3>
      <div class="detail-content">
        <div class="form-group">
          <label>Nombre:</label>
          <span>{{ selectedEstudiante.nombre || "N/A" }}</span>
        </div>
        <div class="form-group">
          <label>Apellido:</label>
          <span>{{ selectedEstudiante.apellido || "N/A" }}</span>
        </div>
        <div class="form-group">
          <label>Cédula:</label>
          <span>{{ selectedEstudiante.cedula || "N/A" }}</span>
        </div>
        <div class="form-group">
          <label>Fecha de Nacimiento:</label>
          <span>{{ selectedEstudiante.fechaNacimiento || "N/A" }}</span>
        </div>
        <div class="form-group">
          <label>Género:</label>
          <span>{{
            selectedEstudiante.genero === "M"
              ? "Masculino"
              : selectedEstudiante.genero === "F"
              ? "Femenino"
              : "N/A"
          }}</span>
        </div>
      </div>
      <button class="close-detail-btn" @click="closeEstudianteDetail">
        Cerrar Detalle
      </button>
    </div>
  </div>
</template>

<script>
import {
  consultarEstudiantesFacahada,
  consultarEstudiantesCedulaFachada,
} from "@/Clients/EstudianteClient";
import EstudianteDetalle from "@/components/EstudianteDetalle.vue";

export default {
  name: "Estudiante2",
  components: {
    EstudianteDetalle,
  },
  data() {
    return {
      students: [],
      deleteMessage: "",
      mensaje: "",
      mensajeColor: "green",
      selectedEstudiante: {},
      showEstudianteModal: false,
    };
  },
  methods: {
    async fetchStudents() {
      try {
        const response = await consultarEstudiantesFacahada();
        this.students = response.datos || response || []; 
        this.mensaje = "Estudiantes consultados exitosamente.";
        this.mensajeColor = "green";

        // Limpiar mensaje después de 3 segundos
        setTimeout(() => {
          this.mensaje = "";
        }, 3000);
      } catch (e) {
        this.mensaje =
          "Error al consultar estudiantes: " + (e.response?.data || e.message);
        this.mensajeColor = "red";
        this.students = [];
      }
    },
    async consultarEstudiantesCedulaFachada(cedula) {
      try {
        const response = await consultarEstudiantesCedulaFachada(cedula);
        const estudiante = response.datos || response;

        // Guardar el estudiante seleccionado para mostrar en la tabla de detalle
        this.selectedEstudiante = estudiante;
      } catch (e) {
        this.mensaje =
          "Error al consultar estudiante: " + (e.response?.data || e.message);
        this.mensajeColor = "red";

        // Limpiar mensaje después de 3 segundos
        setTimeout(() => {
          this.mensaje = "";
        }, 3000);
      }
    },

    closeEstudianteModal() {
      this.showEstudianteModal = false;
      this.selectedEstudiante = {};
    },
    closeEstudianteDetail() {
      this.selectedEstudiante = {};
    },
  },
};
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
}

.btn-consultar {
  width: 100%;
  max-width: 200px;
  display: block;
  margin: 0 auto 20px;
  padding: 12px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.btn-consultar:hover {
  background-color: #369870;
}

/* Tabla para desktop */
.desktop-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.desktop-table th,
.desktop-table td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

.desktop-table th {
  background-color: #42b983;
  color: white;
  font-weight: bold;
}

.desktop-table tr:nth-child(even) {
  background-color: #f8f9fa;
}

.desktop-table tr:hover {
  background-color: #e9ecef;
}

/* Cards para móviles */
.mobile-cards {
  display: none;
  gap: 15px;
  margin-top: 20px;
}

.student-card {
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
}

.card-info {
  margin-bottom: 15px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  padding: 5px 0;
  border-bottom: 1px solid #f0f0f0;
}

.info-row:last-child {
  border-bottom: none;
}

.label {
  font-weight: bold;
  color: #2c3e50;
}

.value {
  color: #495057;
}

.card-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}

/* Botones */
.btn-visualizar,
.btn-eliminar {
  padding: 8px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.btn-visualizar {
  background-color: #42b983;
  color: white;
}

.btn-visualizar:hover {
  background-color: #369870;
  transform: translateY(-1px);
}

.btn-eliminar {
  background-color: #dc3545;
  color: white;
}

.btn-eliminar:hover {
  background-color: #c82333;
  transform: translateY(-1px);
}

.message {
  font-weight: bold;
  margin-top: 20px;
  padding: 12px;
  border-radius: 6px;
  text-align: center;
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
}

.no-data {
  color: #666;
  font-style: italic;
  margin-top: 20px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  text-align: center;
  border: 2px dashed #dee2e6;
}

.detail-section {
  margin-top: 30px;
  padding: 20px;
  border: 2px solid #42b983;
  border-radius: 12px;
  background-color: #f8f9fa;
}

.detail-section h3 {
  color: #42b983;
  margin-top: 0;
  margin-bottom: 20px;
  text-align: center;
  font-size: 1.5rem;
}

.detail-content {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form-group {
  display: flex;
  margin-bottom: 15px;
  align-items: center;
}

.form-group label {
  font-weight: bold;
  width: 180px;
  color: #2c3e50;
  margin-right: 15px;
}

.form-group span {
  flex: 1;
  padding: 10px;
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 4px;
  color: #495057;
}

.close-detail-btn {
  background-color: #6c757d;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  cursor: pointer;
  display: block;
  margin: 0 auto;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.close-detail-btn:hover {
  background-color: #5a6268;
  transform: translateY(-1px);
}

/* Media Queries */
@media (max-width: 768px) {
  .container {
    padding: 10px;
  }

  /* Ocultar tabla y mostrar cards en móviles */
  .desktop-table {
    display: none;
  }

  .mobile-cards {
    display: flex;
    flex-direction: column;
  }

  h2 {
    font-size: 1.5rem;
  }

  .btn-consultar {
    width: 100%;
    max-width: none;
  }

  /* Adaptar sección de detalle */
  .form-group {
    flex-direction: column;
    align-items: flex-start;
  }

  .form-group label {
    width: 100%;
    margin-bottom: 5px;
    margin-right: 0;
  }

  .form-group span {
    width: 100%;
    box-sizing: border-box;
  }

  .detail-section {
    padding: 15px;
  }

  .detail-content {
    padding: 15px;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 5px;
  }

  h2 {
    font-size: 1.3rem;
    margin-bottom: 20px;
  }

  .student-card {
    padding: 15px;
  }

  .card-actions {
    flex-direction: column;
  }

  .btn-visualizar,
  .btn-eliminar {
    width: 100%;
    margin-bottom: 5px;
  }

  .detail-section h3 {
    font-size: 1.2rem;
  }
}

@media (min-width: 769px) {
  .mobile-cards {
    display: none;
  }

  .desktop-table {
    display: table;
  }
}
</style>
