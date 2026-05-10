let contador = localStorage.getItem('contador') ? parseInt(localStorage.getItem('contador')): 0

function actualizarContador(){
    const display = document.getElementById('contador-display');
    display.innerText = contador;
    display.style.color = contador> 0? 'green' : contador < 0 ? 'red': 'grey';
    localStorage.setItem('contador', contador);
    }

function incrementar(){
    contador++;
    actualizarContador();
}

function decrementar(){
    contador--;
    actualizarContador();
   }

function reinicio(){
    contador = 0;
    actualizarContador();
}

// lista de tareas asi bien mamalona
let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

function mostrarTareas(){
    const lista = document.getElementById('tareas-lista');
    if (!lista) return;
    lista.innerHTML = '';
    tareas.forEach((tarea,index) => {
        const li =document.createElement('li');
        li.innerText = tarea.text;
        li.style.textDecoration = tarea.completada ? 'line-through': 'none';
        li.onclick =() => {
            tarea.completada = !tarea.completada;
            mostrarTareas();
            localStorage.setItem('tareas', JSON.stringify(tareas));

        };
        const btnEliminar = document.createElement('button');
        btnEliminar.innerText ='Eleminar';
        btnEliminar.onclick = (e) => {
            e.stopPropagation();
            tareas.splice(index,1);
            mostrarTareas();
            localStorage.setItem('tareas', JSON.stringify(tareas));
        };
        li.appendChild(btnEliminar);
        lista.appendChild(li);
    });
   
}

function agregarTarea(){
    const input = document.getElementById('tarea-input');
    if (input.value){
        tareas.push({ text: input.value,completada:false});
        input.value = '';
        mostrarTareas();
        localStorage.setItem('tareas', JSON.stringify(tareas));
    }
} 

mostrarTareas();

//ADIVINA EL NUMERO
let numerosecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
function adivinar(){
    const input = document.getElementById('numero-input');
    const resultado = document.getElementById('Resultado-adivinanza');
    intentos++;
    const numeroUsuario = parseInt(input.value);
    if (numeroUsuario < numerosecreto) {
        resultado.innerText = "Muy bajo wey";
    } else if (numeroUsuario > numerosecreto){
        resultado.innerText ="Muy alto wey";
    } else {
     resultado.innerText = `¡Correcto! Intentos: ${intentos}`;
    }
}
// Calculadora
let operacion = '';
let resultado = '';

function agregarNumero(num){
    resultado += num.toString();
    document.getElementById('calculadora-display').value =resultado;
}

function operar(op){
    operacion = op;
    resultado += ' ' + op + ' ';
    document.getElementById('calculadora-display').value = resultado;
}

function calcular(){
    try{
        const res = eval(resultado);
        document.getElementById('calculadora-display').value = res;
        resultado = res.toString();
    } catch (error){
        document.getElementById('calculadora-display').value = 'Error';
     
    }
    
}

function borrar(){
    resultado ='';
    document.getElementById('calculadora-display').value= resultado;

}
// colores Aleatorios
function cambiarcolor(){
    const color = '#' + Math.floor(Math.random ()* 16777215).toString(16);
    document.body.style.backgroundColor = color;
    document.getElementById('color-codigo').innerText = color;
 
}
 // TEMPORIZADOR MAMALON
let intervalo;
let tiempoRestante;

function inciartemporizador() {
    
    clearInterval(intervalo);

    const minutosInput = parseInt(document.getElementById('minutos').value) || 0;
    const segundosInput = parseInt(document.getElementById('segundos').value) || 0;

    tiempoRestante = (minutosInput * 60) + segundosInput;

    if (tiempoRestante <= 0) {
        alert("Por favor, ingresa un tiempo válido");
        return;
    }

    actualizarPantalla();

    intervalo = setInterval(() => {
        if (tiempoRestante > 0) {
            tiempoRestante--;
            actualizarPantalla();
        } else {
            clearInterval(intervalo);
            alert("¡Tiempo terminado!");
        }
    }, 1000);
}


function actualizarPantalla() {
    const min = Math.floor(tiempoRestante / 60);
    const seg = tiempoRestante % 60;
    
    
    const formato = `${min.toString().padStart(2, '0')}:${seg.toString().padStart(2, '0')}`;
    
    
    document.getElementById('temporizador-display').innerText = formato;
}

function Detenertemporizador() {
    clearInterval(intervalo);
}

function Reinciartemporizador() {
    clearInterval(intervalo);
    tiempoRestante = 0;
    document.getElementById('minutos').value = '';
    document.getElementById('segundos').value = '';
    document.getElementById('temporizador-display').innerText = '00:00';
}


// Proyecto 7: Generador de Contraseñas
function generarContrasena() {
    const longitud = document.getElementById('longitud').value;
    const mayusculas = document.getElementById('mayusculas').checked;
    const minusculas = document.getElementById('minusculas').checked;
    const numeros = document.getElementById('numeros').checked;
    const simbolos = document.getElementById('simbolos').checked;

    let caracteres = '';
    if (mayusculas) caracteres += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (minusculas) caracteres += 'abcdefghijklmnopqrstuvwxyz';
    if (numeros) caracteres += '0123456789';
    if (simbolos) caracteres += '!@#$%^&*()_+[]{}|;:,.<>?';

    let contrasena = '';
    for (let i = 0; i < longitud; i++) {
        contrasena += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    document.getElementById('contrasena-display').innerText = contrasena;
}

function copiarcontrasena() {
    const texto = document.getElementById('contrasena-display').innerText;
    if (texto === "") return alert("No hay nada que copiar");
    
    navigator.clipboard.writeText(texto);
    alert("¡Copiada!");
}

// Cambio de modo
function Togglemodo() {

    document.body.classList.toggle("modo-oscuro");
}


// piedra, papel. tijera
let puntosUsuario = 0;
let puntosPC = 0;

function jugar(usuario) {
    const opciones = ['piedra', 'papel', 'tijera'];
    const pc = opciones[Math.floor(Math.random() * 3)];
    let mensaje = "";

    if (usuario === pc) {
        mensaje = "Empate. Ambos eligieron " + pc;
    } 
    else if (
        (usuario === 'piedra' && pc === 'tijera') ||
        (usuario === 'papel' && pc === 'piedra') ||
        (usuario === 'tijera' && pc === 'papel')
    ) {
        mensaje = "¡Ganaste! " + usuario + " vence a " + pc;
        puntosUsuario++; // Sumamos punto al jugador
    } 
    else {
        mensaje = "Perdiste. " + pc + " vence a " + usuario;
        puntosPC++; // Sumamos punto a la PC
    }

    
    document.getElementById('resultado-texto').innerText = mensaje;
    
    document.getElementById('puntos-usuario').innerText = puntosUsuario;
    document.getElementById('puntos-pc').innerText = puntosPC;

}

function reiniciarJuego() {
   
    puntosUsuario = 0;
    puntosPC = 0;

    document.getElementById('puntos-usuario').innerText = "0";
    document.getElementById('puntos-pc').innerText = "0";
    document.getElementById('resultado-texto').innerText = "¡El marcador se ha reiniciado!";
}

// galeria de imagenes

const imagenes = [
    { url: 'https://static.nationalgeographicla.com/files/styles/image_3200/public/nationalgeographic_2788792_0.jpg?w=1900&h=1267', tag: 'Animales', nombre: 'León' },
    { url: 'https://i.pinimg.com/564x/60/8c/b3/608cb359dec14f358c9138b7625e2c2a.jpg', tag: 'Animales', nombre: 'Perro' },
    { url: 'https://img.magnific.com/foto-gratis/primer-plano-zorro-rojo-vulpes-vulpes-estado-salvaje_181624-57131.jpg?semt=ais_hybrid&w=740&q=80', tag: 'Animales', nombre: 'Zorro' },
    { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400', tag: 'Tecnología', nombre: 'Microchip' },
    { url: 'https://i.blogs.es/836613/hardware/1366_2000.jpg', tag: 'Tecnología', nombre: 'Hardware' },
    { url: 'https://hackernoon.imgix.net/images/MUo6MihNAVUIcUvRBbcToKZ7MKh1-tt93roj.jpeg', tag: 'Tecnología', nombre: 'Código' },
    { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400', tag: 'Naturaleza', nombre: 'Montañas' },
    { url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=400', tag: 'Naturaleza', nombre: 'Lago' },
    { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400', tag: 'Naturaleza', nombre: 'Bosque' }
];

const grid = document.getElementById('Imagenes-grid');
const buscador = document.getElementById('Buscador');

function renderizar(lista) {
    grid.innerHTML = ''; 
    
    lista.forEach(img => {
        const div = document.createElement('div');
        div.className = 'tarjeta';
        div.innerHTML = `<img src="${img.url}" alt="${img.nombre}"><p>${img.nombre}</p>`;
        div.onclick = () => abrirModal(img.url);
        grid.appendChild(div);
    });
}

function filtrarCategoria(categoria) {
    if (categoria === 'Todas') {
        renderizar(imagenes);
    } else {
        const filtradas = imagenes.filter(i => i.tag === categoria);
        renderizar(filtradas);
    }
}


buscador.addEventListener('input', (e) => {
    const texto = e.target.value.toLowerCase();
    const filtradas = imagenes.filter(i => 
        i.nombre.toLowerCase().includes(texto) || i.tag.toLowerCase().includes(texto)
    );
    renderizar(filtradas);
});


function abrirModal(url) {
    const overlay = document.getElementById('Overlay');
    document.getElementById('Imagen-Modal').src = url;
    overlay.style.display = 'flex';
}

function cerrarModal() {
    document.getElementById('Overlay').style.display = 'none';
}


renderizar(imagenes);

document.getElementById("galeria-imagenes").style.display = "block";

    

document.querySelectorAll('#menu-proyectos li').forEach(item => {
    item.addEventListener('click', () => {
        
       
        document.querySelectorAll('#menu-proyectos li').forEach(li => {
            li.classList.remove('activo');
        });
        
        item.classList.add('activo');
        
        
        const id = item.getAttribute('data-id');
        
        document.querySelectorAll('.proyecto').forEach(seccion => {
            seccion.style.display = 'none';
            if (seccion.id === id) {
                seccion.style.display = 'block';
            }
        });
    });
});

function MostrarSeccion(idSeccion) {
    
    const proyectos = document.querySelectorAll('.proyecto');

    
    proyectos.forEach(proyecto => {
        proyecto.style.display = 'none';
    });

    const seccionAMostrar = document.getElementById(idSeccion);
    if (seccionAMostrar) {
        seccionAMostrar.style.display = 'block';
    } else {
        console.error("No se encontró la sección con ID:", idSeccion);
    }
}
 

window.addEventListener('beforeunload', () => {
    localStorage.setItem('scrollPosition', window.scrollY);
});

window.addEventListener('load', () => {
    const pos = localStorage.getItem('scrollPosition');
    if (pos) {
        setTimeout(() => window.scrollTo(0, parseInt(pos)), 50);
    }
});

