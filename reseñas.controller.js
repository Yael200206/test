import { test } from "../modelos/Alumnos.Model.js"

//1
Tabla.create({
    Alumno: "Sofía",
    Califiación: "9",
    Materia: "Desarrollo Web", 
    Asistencia: "9",
    PromedioGral: "8.5",
    Grado: "4",
});

//2
Tabla.create({
    Alumno: "Santiago",
    Califiación: 6.0,
    Materia: "Bases de Datos", 
    Asistencia: 7,
    PromedioGral: 7.2,
    Grado: 4,
})

//3
Tabla.create({
    Alumno: "Valentina",
    Califiación: 10,
    Materia: "Ciberseguridad", 
    Asistencia: 10,
    PromedioGral: 9.8,
    Grado: 4,
})

//4
Tabla.create({
    Alumno: "Mateo",
    Califiación: 7.8,
    Materia: "Estructura de Datos", 
    Asistencia: 8,
    PromedioGral: 8.0,
    Grado: 4,
})

//5
Tabla.create({
    Alumno: "Isabella",
    Califiación: 8.5,
    Materia: "Desarrollo Web", 
    Asistencia: 9,
    PromedioGral: 8.9,
    Grado: 4,
})

//6
Tabla.create({
    Alumno: "Sebastián",
    Califiación: 5.5,
    Materia: "Bases de Datos", 
    Asistencia: 6,
    PromedioGral: 6.8,
    Grado: 4,
})

//7
Tabla.create({
    Alumno: "Camila",
    Califiación: 9.0,
    Materia: "Ciberseguridad", 
    Asistencia: 10,
    PromedioGral: 9.1,
    Grado: 4,
})

//8
Tabla.create({
    Alumno: "Diego",
    Califiación: 8.0,
    Materia: "Estructura de Datos", 
    Asistencia: 9,
    PromedioGral: 7.9,
    Grado: 4,
})

//9
Tabla.create({
    Alumno: "Mariana",
    Califiación: 9.7,
    Materia: "Desarrollo Web", 
    Asistencia: 10,
    PromedioGral: 9.4,
    Grado: 4,
})

//10
Tabla.create({
    Alumno: "Nicolás",
    Califiación: 7.0,
    Materia: "Bases de Datos", 
    Asistencia: 8,
    PromedioGral: 7.5,
    Grado: 4,
})

export const tet = () => console.log("llamando el controlador en app")
