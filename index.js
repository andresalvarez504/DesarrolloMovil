//esta es la definicion de una funcion tradicional que trae una variable de nombre 

function hello(name){
    return `hello, ${name}! welcome to this class`;
};
console.log(hello("juan"));


const estudiante = [
{nombre: "juan", calificaciones: [3,4,3,2,4], asignatura:"Programación", promedio:0, total:0},
{nombre: "Lina", calificaciones: [2,5,3,2, 4], asignatura:"diseño de interfaces", promedio:0,   total:0},
{nombre: "Luis", calificaciones: [3,5,2,2,3], asignatura:"base de datos", promedio:0,total:0},
];

//calcular el promedio de las calificaciones de cada estudiante
function getAverage(){
    for(let i=0; i<estudiante.length; i++){
        estudiante[i].calificaciones.forEach((calificacion) => {
            estudiante[i].total += calificacion;
        });
        estudiante[i].promedio = estudiante[i].total/estudiante[i].calificaciones.length;
    }
        
    }
 getAverage();
for(let i=0; i<estudiante.length; i++){
   
    console.log(`El promedio de ${estudiante[i].nombre} es: ${estudiante[i].promedio}`);
}


//funcion flecha para calcular si tuvo buen promedio o no

const goodnote =()=>{
    for(let i=0; i<estudiante.length; i++){
        if(estudiante[i].promedio >= 3){
            console.log(`${estudiante[i].nombre} tuvo un buen promedio`);
        }else{
            console.log(`${estudiante[i].nombre} no tuvo un buen promedio`);
        }
}
};
goodnote();
