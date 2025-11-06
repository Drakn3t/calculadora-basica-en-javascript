function agregar(valor){
    document.getElementById("pantalla").value += valor;
}

function borrar(){
    document.getElementById("pantalla").value = ""; 
}

function calcular(){
    const valorPantalla = document.getElementById("pantalla").value;
    const resultado = eval(valorPantalla);
    document.getElementById("pantalla").value = resultado;
}
function borrarTodo(){
    document.getElementById("pantalla").value = ""; 
}

function borrarUltimo(){
    const valorPantalla = document.getElementById("pantalla").value;
    document.getElementById("pantalla").value = valorPantalla.slice(0, -1);
}
function calcular(){
    const valorPantalla = document.getElementById("pantalla").value;
    try {
        const resultado = eval(valorPantalla);
        document.getElementById("pantalla").value = resultado;
    } catch (error) {
        document.getElementById("pantalla").value = "Error";
    }
}