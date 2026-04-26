/* Ejercicio 1: Número primo

class Numero {
  constructor(valor) {
    this.valor = valor;
  }

  esPrimo() {
  if (this.valor <= 1) return false;
  if (this.valor === 2) return true;
  if (this.valor % 2 === 0) return false;
  
  for (let i = 3; i <= Math.sqrt(this.valor); i += 2) {
    if (this.valor % i === 0) return false;
  }
  return true;
}

// Prueba
const num1 = new Numero(7);
console.log("¿Es primo?", num1.esPrimo());

*/

/* Diferencia entre mayor y menor

class AnalizadorNumeros {
  constructor(numeros) {
    this.numeros = numeros;
  }

  diferencia() {
    const mayor = Math.max(...this.numeros);
    const menor = Math.min(...this.numeros);
    return mayor - menor;
  }
}

// Prueba
let numeros = [3, 7, 1, 9, 4];
const analisis = new AnalizadorNumeros(numeros);
console.log("Diferencia:", analisis.diferencia());
*/

/* Propina restaurante

class Restaurante {
  constructor(total) {
    this.total = total;
  }

  calcularPropina() {
    if (this.total > 50) {
      return this.total * 0.15;
    } else {
      return this.total * 0.10;
    }
  }
}

// Prueba
const cuenta = new Restaurante(60);
console.log("Propina:", cuenta.calcularPropina());
*/

/* Autenticación con 3 intentos

class SistemaLogin {
  constructor(usuarios) {
    this.usuarios = usuarios;
    this.intentos = 0;
    this.maxIntentos = 3;
  }

  validar(usuario, contrasena) {
    if (this.intentos >= this.maxIntentos) {
      console.log("Acceso bloqueado");
      return;
    }

    const encontrado = this.usuarios.find(
      u => u.usuario === usuario && u.contrasena === contrasena
    );

    if (encontrado) {
      console.log("Acceso permitido");
    } else {
      this.intentos++;
      console.log("Credenciales incorrectas. Intento:", this.intentos);
    }
  }
}

const usuariosRegistrados = [
  { usuario: "admin", contrasena: "1234" },
  { usuario: "user", contrasena: "abcd" }
];

const login = new SistemaLogin(usuariosRegistrados);
login.validar("admin", "0000");
login.validar("admin", "1111");
login.validar("admin", "1234");

*/

/* Contar menores y adultos

class Personas {
  constructor(edades) {
    this.edades = edades;
  }

  contar() {
    let menores = 0;
    let adultos = 0;

    this.edades.forEach(edad => {
      if (edad < 18) {
        menores++;
      } else {
        adultos++;
      }
    });

    return { menores, adultos };
  }
}

let edades = [12, 18, 25, 15, 30, 17];
const grupo = new Personas(edades);
console.log(grupo.contar());
*/

/* Total de pedido + descuento

class Pedido {
  constructor(platos) {
    this.platos = platos;
  }

  calcularTotal() {
    let total = this.platos.reduce((acc, plato) => acc + plato.precio, 0);

    if (total > 100) {
      total *= 0.85; 
    }

    return total;
  }
}

let pedido = [
  { nombre: "Pizza", precio: 40 },
  { nombre: "Pasta", precio: 50 },
  { nombre: "Ensalada", precio: 20 }
];

const orden = new Pedido(pedido);
console.log("Total:", orden.calcularTotal());

*/

/* Acceso con contraseña (3 intentos)

class Seguridad {
  constructor(contrasenas) {
    this.contrasenas = contrasenas;
    this.intentos = 0;
  }

  verificar(password) {
    if (this.intentos >= 3) {
      console.log("Acceso bloqueado");
      return;
    }

    if (this.contrasenas.includes(password)) {
      console.log("Acceso permitido");
    } else {
      this.intentos++;
      console.log("Incorrecto. Intento:", this.intentos);
    }
  }
}

let contraseñasValidas = ["admin123", "empleado456", "jefe789"];
const acceso = new Seguridad(contraseñasValidas);

acceso.verificar("123");
acceso.verificar("abc");
acceso.verificar("admin123");
*/ 


/* Validar contraseña segura

class ValidadorPassword {
  constructor(password) {
    this.password = password;
  }

  esSegura() {
    const tieneLongitud = this.password.length >= 8;
    const tieneMayuscula = /[A-Z]/.test(this.password);
    const tieneNumero = /[0-9]/.test(this.password);

    return tieneLongitud && tieneMayuscula && tieneNumero;
  }
}

const pass = new ValidadorPassword("Password123");
console.log("¿Es segura?", pass.esSegura());
*/


/* Verificar habitaciones disponibles 


class Hotel {
  constructor(habitaciones) {
    this.habitaciones = habitaciones;
  }

  disponibles() {
    return this.habitaciones.filter(h => h.disponible);
  }
}

let habitacionesDisponibles = [
  { numero: 101, disponible: true },
  { numero: 102, disponible: false },
  { numero: 103, disponible: true }
];

const hotel = new Hotel(habitacionesDisponibles);
console.log(hotel.disponibles());

*/

/* Código promocional

class Promociones {
  constructor(codigos) {
    this.codigos = codigos;
  }

  esValido(codigo) {
    return this.codigos.includes(codigo);
  }
}

// Prueba
const sistemaPromo = new Promociones([
  "PROMO10",
  "DESCUENTO20",
  "AHORRO30"
]);

console.log("¿Código válido?", sistemaPromo.esValido("PROMO10"));
*/

/* Asientos disponibles en vuelo

class Aerolinea {
  constructor(vuelos) {
    this.vuelos = vuelos;
  }

  verificarDisponibilidad(codigo, fecha) {
    const vuelo = this.vuelos.find(
      v => v.vuelo === codigo && v.fecha === fecha
    );

    if (vuelo && vuelo.asientosDisponibles > 0) {
      return "Hay asientos disponibles";
    } else {
      return "No hay disponibilidad";
    }
  }
}

let vuelos = [
  { vuelo: "A123", fecha: "2023-12-15", asientosDisponibles: 50 },
  { vuelo: "B456", fecha: "2023-12-15", asientosDisponibles: 0 },
  { vuelo: "C789", fecha: "2023-12-16", asientosDisponibles: 30 }
];

const air = new Aerolinea(vuelos);
console.log(air.verificarDisponibilidad("A123", "2023-12-15"));
*/

/* Promedio de notas

class Alumno {
  constructor(notas) {
    this.notas = notas;
  }

  evaluar() {
    const suma = this.notas.reduce((acc, n) => acc + n, 0);
    const promedio = suma / this.notas.length;

    if (promedio >= 13) {
      return `Aprobado con ${promedio}`;
    } else {
      return `Desaprobado con ${promedio}`;
    }
  }
}


const alumno = new Alumno([15, 14, 13, 12, 16]);
console.log(alumno.evaluar());

*/

/* Cajero automático

class Cajero {
  constructor(saldo) {
    this.saldo = saldo;
  }

  retirar(monto) {
    if (monto > this.saldo) {
      return "Fondos insuficientes";
    } else {
      this.saldo -= monto;
      return `Retiro exitoso. Saldo restante: ${this.saldo}`;
    }
  }
}


const cajero = new Cajero(1500);
console.log(cajero.retirar(200));
*/ 

/* Stock menor a 5

class Inventario {
  constructor(stock) {
    this.stock = stock;
  }

  bajos() {
    return this.stock.filter(s => s < 5);
  }
}

let stock = [10, 2, 7, 1, 15];
const inv = new Inventario(stock);
console.log(inv.bajos());

*/

/* Sistema de descuentos

class Tienda {
  constructor(total) {
    this.total = total;
  }

  aplicarDescuento() {
    if (this.total > 500) {
      return this.total * 0.8;
    } else if (this.total > 200) {
      return this.total * 0.9;
    } else {
      return this.total;
    }
  }
}

const compra = new Tienda(300);
console.log(compra.aplicarDescuento());

*/

/* Sistema de votación

class Votacion {
  constructor(votos) {
    this.votos = votos;
  }

  contar() {
    let a = 0;
    let b = 0;

    this.votos.forEach(v => {
      if (v === "A") a++;
      if (v === "B") b++;
    });

    return { A: a, B: b };
  }
}

let votos = ["A", "B", "A", "A", "B"];
const votacion = new Votacion(votos);
console.log(votacion.contar());
*/


/* Total + IGV

class Venta {
  constructor(productos) {
    this.productos = productos;
  }

  totalConIGV() {
    const total = this.productos.reduce((acc, p) => acc + p, 0);
    const igv = total * 0.18;
    return total + igv;
  }
}

let productos = [50, 80, 100, 130, 190];
const venta = new Venta(productos);
console.log("Total con IGV:", venta.totalConIGV());
*/ 