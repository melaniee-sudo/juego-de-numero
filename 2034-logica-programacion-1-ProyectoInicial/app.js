let numeroMaxPosible = 10;
let numeroSecreto = Math.floor(Math.random()*numeroMaxPosible) + 1;
let numeroUsuario = 0;
let intentos = 1;
let maximoIntentos = 2;
//let palabraVeces = 'Vez';

console.log (numeroSecreto);

numeroMaxPosible = parseInt(prompt(`Cual quieres que sea el numero maximo posible: `))
while (numeroSecreto != numeroUsuario){
    numeroUsuario = parseInt(prompt (`Me indicas un numero porfavor (1-${numeroMaxPosible})`));   //= de asignacion, solicitarle al usuario informacion
    //numeroUsuario es String, pero lo estas comparando con un numero, parseInt lo vuelve entero.
    /* a donde se va el dato solicitado? la memoria
        en javascript tenemos 3 palabras reservadas importantes, 
        quienes definen como se comporta nuestra cajita de memoria (const, let, var)*/
    /* de momento usaremos let, es la forma adecuada para este tipo de proyecto*/

    console.log(typeof(numeroUsuario)); 
    /* navegador, 3puntos, masherramientas, herramientas de desarrollador = abrir la consola en el navegador
    console.log es para imprimir una variable en la consola y visualizar q se guardo
    de esta manera el propio navegador es utilizado para renderizar el codigo

    incluir console.log para verificar el flujo del programa, los valores de las variables y otra información relevante durante la fase de desarrollo.

    sin comillas porque es una variable, su valor puede cambiar, estas llamando a su espacio de memoria
    si tuviera comillas, java lo toma como un string, una constante que se definio y no cambiara*/
    if (numeroUsuario == numeroSecreto){
        alert (`Acertaste el numero ${numeroUsuario} despues de ${intentos} ${intentos == 1 ? 'vez' : 'veces'}`)
        //operador ternario si esto ? pasa esto : de lo contrario esto
    }else{
        if (numeroUsuario > numeroSecreto){
            alert ("El numero esperado es menor");
        } else{
            alert ('El numero esperado es mayor');
        }
        intentos ++; //intentos += 1; //intentos = intentos + 1; (osea lo q tiene le suma 1)
        //incrementa el contador cuando no acierte
        
        /*palabraVeces = 'veces'; en el primer intento solo es vez, pero cuando los intentos incrementan
        ya se vuelve veces y transforma el string de la variable palabraVeces
        esto ya te lo ahorraste usando operador ternario en la linea 22*/
        if (intentos > maximoIntentos){
            alert (`llegaste al limite de ${maximoIntentos} intentos`);
            break;
        }
    }
}
