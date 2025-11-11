//declaramos la funcion asincrona que va a realizar la peticion al clic en el boton
async function obtenerDatos() {
    //obtenemos el valor del input
    const clave = document.getElementById('clave').value.trim();

    //verificamos que el input no este vacio
    if (!clave) {
        document.getElementById('demo').textContentext = 'Por favor, ingrese una clave.';
        return;
    }

    let myPromise = new Promise((resolve, reject) =>{
        //creamos el objeto XMLHttpRequest para enviar la peticion y recibir la respuesta datos del servidor
        let req = new XMLHttpRequest();

        //abrimos la conexion con el metodo POST y la URL del archivo PHP que recibe los datos
        req.open('POST', `https://dawcampusjalpa2025.duckdns.org/ejercicio18/api/empleado.php`);

        //indicamos que enviaremos datos en formato JSON
        req.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');

        //evento que se ejecuta cuando el servidor responde
        req.onload = function() {
            //si la respuesta es exitosa (codigo 200) {
            if (req.status === 200) {
                try{
                    //convertimos la respuesta (texto) a un objeto JSON y resolvemos la promesa con el objeto JSON
                    resolve(JSON.parse(req.responseText));
                }catch(e){
                    reject(new Error('la respuesta JSON no es valida.'));
                }//fin del cacht
                
        }else{

            reject(new Error('Error HTTP ' + req.status));

        }//fin del if req.status

    }//fin funcion onload

    //Evento que se ejecuta si hay un error de red a CORS
    req.onerror = function() {
        reject(new Error('Error de red o de CORS'));
    }
    req.send(JSON.stringify({ clave: clave })); //enviamos la peticion con los datos en formato JSON

    });//fin de la promesa

    try {
        const respuesta = await myPromise; //esperamos a que la promesa se resuelva y obtenemos la respuesta

        //Mostramos los datos obtenidos en el elemento con id 'demo'
        //si existe el campo 'nombre', mostramos todo la informacion del empleado
        //si no, mostramos el mensaje devuelto por el servidor (p. ej., "Empleado no encontrado")
        //la respuesta ya viene en objeto JSON no es nesesario utilizar JSON.parse
        console.log(data);
        if (data.clave === undefined) {
            document.getElementById('respuesta').innerHTML = '<span style= "color: red;">  ${data.mensaje} </span>';
        }else{
            document.getElementById('respuesta').innerHTML = `
                Clave del cliente: ${data.clave} <br>
                Nombre: ${data.nombre} <br>
                Puesto: ${data.puesto} <br>
                Sueldo: ${data.sueldo};
            `;
        }
        
    }catch (error) {
        document.getElementById('respuesta').innerHTML = 'Error: ' + error.message;
    }
}//fin de la funcion async