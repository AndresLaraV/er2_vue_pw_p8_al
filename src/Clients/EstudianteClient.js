import axios from 'axios';

const URL_API = 'http://localhost:8081/api/matricula/v1/estudiantes';


const guardar = async (body) => {
    const response = await axios.post(`${URL_API}`, body);
    console.log("Guardado exitoso");
    return response.data;
}


const consultarEstudiantes = async () => {
    const response = await axios.get(`${URL_API}`);
    console.log("Consulta exitosa");
    return response.data;
}

const consultarEstudiantesCedula = async (cedula) => {
    const response = await axios.get(`${URL_API}/${cedula}`);
    console.log("Consulta por cedula exitosa");
    return response.data;
}

//Fachadas
export const guardarFacahada = async (body) => {
    await guardar(body);
}

export const consultarEstudiantesFacahada = async () => {
    return await consultarEstudiantes();
}

export const consultarEstudiantesCedulaFachada = async (cedula) => {
    return await consultarEstudiantesCedula(cedula);
}
