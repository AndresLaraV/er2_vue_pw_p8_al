<template>
  <div class="form-container">
    <h2>Crear Nuevo Estudiante</h2>
    <form @submit.prevent="saveStudent">
      <div>
        <label for="nombre">Nombre:</label>
        <input type="text" id="nombre" v-model="student.nombre" required />
      </div>
      <div>
        <label for="apellido">Apellido:</label>
        <input type="text" id="apellido" v-model="student.apellido" required />
      </div>
      <div>
        <label for="cedula">Cédula:</label>
        <input type="text" id="cedula" v-model="student.cedula" required />
      </div>
      <div>
        <label for="fechaNacimiento">Fecha de nacimiento:</label>
        <input
          type="date"
          id="fechaNacimiento"
          v-model="student.fechaNacimiento"
          required
        />
      </div>
      <div>
        <label for="genero">Género:</label>
        <select id="genero" v-model="student.genero" required>
          <option value="">Selecciona un género</option>
          <option value="M">Masculino</option>
          <option value="F">Femenino</option>
        </select>
      </div>
      <button type="submit">Guardar</button>
    </form>
    <div v-if="mensaje" class="message" :style="{ color: mensajeColor }">
      {{ mensaje }}
    </div>
  </div>
</template>

<script>
import { guardarFacahada } from "@/Clients/EstudianteClient";
export default {
  name: "Estudiante1",
  data() {
    return {
      student: {
        nombre: "",
        apellido: "",
        cedula: "",
        fechaNacimiento: "",
        genero: "",
      },
      mensaje: "",
      mensajeColor: "green",
    };
  },
  methods: {
    async saveStudent() {
      try {
        if (
          !this.student.nombre ||
          !this.student.apellido ||
          !this.student.cedula ||
          !this.student.fechaNacimiento ||
          !this.student.genero
        ) {
          this.mensaje = "Completa todos los campos para guardar.";
          this.mensajeColor = "red";
          return;
        }
        const studentToBody = {
          nombre: this.student.nombre,
          apellido: this.student.apellido,
          cedula: this.student.cedula,
          fechaNacimiento: this.student.fechaNacimiento,
          genero: this.student.genero,
        };
        await guardarFacahada(studentToBody);
        this.mensaje = "Se ha guardaddo exitosamente el Estudiante.";
        this.mensajeColor = "green";

        // Limpiar formulario después de guardar 
        setTimeout(() => {
          this.student = {
            nombre: "",
            apellido: "",
            cedula: "",
            fechaNacimiento: "",
            genero: "",
          };
          this.mensaje = "";
        }, 3000);
      } catch (e) {
        this.mensaje = "Error al guardar: " + (e.response?.data || e.message);
        this.mensajeColor = "red";
      }
    },
  },
};
</script>

<style scoped>
.form-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
}

form {
  background-color: #f8f9fa;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

div {
  margin-bottom: 20px;
}

label {
  display: block;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 5px;
}

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  box-sizing: border-box;
  transition: border-color 0.3s ease;
}

select {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  box-sizing: border-box;
  transition: border-color 0.3s ease;
  background-color: white;
  cursor: pointer;
}

input:focus,
select:focus {
  outline: none;
  border-color: #42b983;
  box-shadow: 0 0 0 2px rgba(66, 185, 131, 0.2);
}

button {
  width: 100%;
  padding: 15px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #369870;
}

button:active {
  transform: translateY(1px);
}

.message {
  font-weight: bold;
  margin-top: 20px;
  padding: 10px;
  border-radius: 4px;
  text-align: center;
}

/* Media Queries para Responsividad */
@media (max-width: 768px) {
  .form-container {
    padding: 10px;
  }

  form {
    padding: 20px;
  }

  h2 {
    font-size: 1.5rem;
  }

  input {
    font-size: 16px; /* Evita zoom en iOS */
  }
  
  select {
    font-size: 16px; /* Evita zoom en iOS */
  }
}

@media (max-width: 480px) {
  .form-container {
    padding: 5px;
  }

  form {
    padding: 15px;
  }

  h2 {
    font-size: 1.3rem;
    margin-bottom: 20px;
  }

  div {
    margin-bottom: 15px;
  }

  input {
    padding: 10px;
  }
  
  select {
    padding: 10px;
  }

  button {
    padding: 12px 20px;
  }
}

@media (min-width: 769px) {
  /* Para pantallas más grandes, opcional layout horizontal */
  .form-row {
    display: flex;
    gap: 15px;
  }

  .form-row div {
    flex: 1;
  }
}
</style>