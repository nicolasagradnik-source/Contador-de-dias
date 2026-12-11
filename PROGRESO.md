# Progreso de Nico

Proyecto: contador de días hasta una fecha (JavaScript en el navegador: `index.html` + `script.js`).

## Clase 1: Variables y tipos de datos (completada)

**Qué vio**
- Una variable es una caja con nombre que guarda algo.
- `const` (no cambia) y `let` (cambia).
- Tipos: texto (con comillas), número, true/false.
- `console.log(...)` para mostrar cosas; abrir la consola del navegador (Ctrl + Shift + J).
- Diferencia entre `console.log(caja)` y `console.log("texto")`.
- Git: instaló Git, configuró nombre y mail solo para este repo, y usó `git status`, `git add .`, `git commit -m` y `git push -u origin main`.

**Qué logró**
- Armó `index.html` + `script.js` y los abrió en el navegador.
- Creó las cajas `Evento` y `fecha` y mostró `Evento: Mi cumple` en la consola.
- Primer commit y primer push a su GitHub (nicolasagradnik-source/Contador-de-dias), con autor Nicolas Agradnik.

**Qué le costó**
- Distinguir el nombre de una caja (sin comillas) del texto que se muestra (con comillas).
- Que un nombre de caja no puede tener espacios.
- Entender que el código se mira en el navegador y no en VS Code (guardar con Ctrl + S, recargar con F5).
- La fecha escrita sin comillas (`2027-4-15`) se calcula como una resta.

**Chequeo final**
- `let` vs `const`: bien (lo explicó con el puntaje de un juego).
- Fecha con comillas vs resta: bien.
- `console.log(Evento)` vs `console.log("Evento")`: respondió al revés la primera vez; después lo practicó en su código.

## Clase 2: Operaciones y fechas (completada)

**Qué vio**
- Operaciones con números (`+ - * /`) y guardar el resultado en una caja.
- `Math.round(...)` para redondear.
- Fechas: `new Date()` es el momento actual; `new Date("2027-04-15")` es esa fecha. Restar dos fechas da milisegundos.
- Convertir milisegundos a días dividiendo por `8.64e+7` (milisegundos de un día).
- Mezclar texto y variables en un `console.log` separándolos con comas.
- `<meta charset="UTF-8">` en `index.html` para que las tildes se vean bien.

**Qué logró**
- Mensaje en la consola: `Faltan 174 días para Mi cumple`, calculado a partir de la fecha de hoy.
- Entendió por qué da 174 y no 175 (`new Date()` incluye la hora de ahora).
- Commit y push de la clase 2 hechos por él.

**Qué le costó**
- Escribir a mano un valor que ya estaba en una caja (el número dentro de `Math.round`, la fecha de hoy): lo corrigió con ayuda.
- Poner comillas por error en un nombre de caja (`Math.round("días")` dio `NaN`).
- El orden: crear la caja antes de usarla.
- Separar las piezas de un `console.log` con comas, y confundir `x` con `*` para multiplicar.
- Tildes en nombres de variables (`días`) y mojibake (`dÃas`).

**Chequeo final**
- Por qué se divide por `8.64e+7`: entendió que convierte a días; se completó con que son los milisegundos de un día.
- `Math.round`: bien. Por qué la caja va antes del `console.log`: bien.

**Pendiente**
- Dejar prolijo `script.js`: sacar los `console.log` de prueba (caramelos, `hoy`, `cumple`) y poner la tilde en "días" del mensaje.
- Nombres de variables: empezar con minúscula (`evento`, no `Evento`), sin tildes ni `ñ`, y que diga qué guardan.
- Usar la caja `fecha` en vez de repetir `"2027-4-15"` en `new Date(...)`, y escribir la fecha como `"2027-04-15"`.
- Mensajes de commit más cortos.

## Clase 3: if / else (completada)

**Qué vio**
- `if / else`: el programa elige qué hacer según una condición.
- Comparaciones: `<`, `>`, `>=`, `===`. Un solo `=` guarda en una caja, `===` compara.
- Llaves `{ }`: cada una que se abre tiene que cerrarse.
- Encadenar decisiones con `else if` (lo descubrió él; se profundiza en la clase 4).

**Qué logró**
- Los tres mensajes de la misión: `Faltan X días`, `Ya pasó hace X días` y `¡Es hoy! 🎉`.
- Descubrió solo por qué `dias === 0` no funcionaba (los días tienen decimales) y lo arregló con `diasRedondeados`.
- Limpió `script.js` borrando los `console.log` de prueba y la parte de los caramelos.
- Commit y push de la clase 3 hechos por él.

**Qué le costó**
- Separar las piezas de un `console.log` con comas (se repitió).
- Usar `=` en vez de `===` en una comparación.
- Contar las llaves al anidar un `if` adentro de un `else`.
- Hacer cambios en el bloque equivocado (el `* -1` en el `else` en vez del `if`); se perdió y volvió a un estado que andaba.
- Crear una caja dentro de un `if` y querer usarla afuera.

**Pendiente**
- Responder el chequeo de la clase 3: para qué sirve `if / else`, por qué `===` y no `=`, por qué `dias === 0` fallaba.
- Revisar la fecha real del evento en `script.js` (la última era de prueba).
- Nombres de variables: empezar con minúscula (`evento`), sin tildes ni `ñ`.
- Usar la caja `fecha` en vez de repetir la fecha en `new Date(...)`, y usar `diasRedondeados` también en los mensajes. Revisar si hace falta la caja `dia`, que repite `dias`.
- Escribir las fechas completas (`"2027-04-15"`).

## Clase 4: else if y casos especiales (completada)

**Qué vio**
- Cadenas de `if / else if / else`: se revisan de arriba hacia abajo y gana la primera condición verdadera, por eso **el orden importa** (el caso específico "1 día" va antes que el rango "menos de 7").
- Un solo `if` al principio y un solo `else` al final; los `else if` van en el medio.
- Adelanto de `&&` ("y"), que se ve en la clase 5.

**Qué logró**
- Una sola cadena con todos los casos: ya pasó, es hoy, falta 1 día, ¡Ya casi!, Uff falta un montón y Faltan X días.
- Encontró solo un bug: con la fecha de hoy salía "Ya pasó hace 0 días", porque `dia < 0` comparaba el número con decimales; lo resolvió comparando `diasRedondeados`.
- Commit y push de la clase 4 hechos por él.

**Qué le costó**
- Mezclar el ejemplo de la clase (notas, pizzas) con su código, y copiar nombres de cajas del ejemplo.
- Tener dos cadenas de `if` separadas, que muestran dos mensajes; juntarlas en una sola.
- Elegir la caja correcta en la comparación (puso `hoy` en vez de `diasRedondeados`).
- Escribir la fecha completa (`"2020-1-"` daba `NaN`).
- Se frustró y pidió ayuda cuando tenía muchos cambios juntos: funciona mejor de a un paso.

**Pendiente**
- Responder el chequeo de las clases 3 y 4 (orden de los `else if`, qué pasa si se cumplen varios, por qué `diasRedondeados` en vez de `dia`).
- Pulir mensajes: `Falta 1 día` (mayúscula y un solo espacio), `montón` con tilde, y decidir si "¡Ya casi!" es `< 7` o `<= 7`.
- Limpiar `script.js`: las cajas `fecha` y `dia` no se usan; usar `diasRedondeados` también en los mensajes; nombres con minúscula (`evento`).
- Escribir fechas completas con formato `"2027-04-15"`.
- Mensajes de commit que cuenten qué hizo (el de la clase 4 dice "if y else").

## Clase 5: operadores lógicos (completada)

**Qué vio**
- `&&` ("y": las dos condiciones a la vez), `||` ("o": alcanza con una) y `!` ("no": da vuelta el resultado).
- `fecha.getDay()` devuelve el día de la semana (0 domingo ... 6 sábado).

**Qué logró**
- "Entre 2 y 7 días" con `diasRedondeados >= 2 && diasRedondeados <= 7` (el caso de 1 día queda arriba).
- Aviso de fin de semana con `diaDeLaSemana === 0 || diaDeLaSemana === 6`, probado con una fecha de sábado.
- Commit y push de la clase 5 hechos por él.

**Qué le costó**
- Elegir el operador correcto: cambió `&&` por `||` en el rango de días sin querer, y después dejó los límites al revés (`>= 7 && <= 2`, que nunca se cumple).
- Olvidar el operador entre dos comparaciones.
- El orden: usar una caja antes de crearla (`console.log` antes del `const`).
- Pasarle cosas a `getDay()`, que va con paréntesis vacíos.

**Chequeo final**
- `&&` es "y" y `||` es "o": bien. `!` da vuelta el resultado: bien.
- Por qué rango de días con `&&` y fin de semana con `||`: no lo explicó todavía; quedó pendiente.

**Pendiente**
- Explicar con sus palabras por qué `&&` en el rango y `||` en el fin de semana (un día no puede ser sábado y domingo a la vez).
- Mostrar la cantidad de días también en el mensaje `Uff, falta un montón` (hoy el número no aparece cuando faltan 100 o más); lo preguntó él.
- Sacar el `console.log(diaDeLaSemana)` de prueba; la caja `dia` y `fecha` no se usan.
- Pulir mensajes: `Falta 1 día`, `montón` con tilde, y decidir `<` o `<=` en los límites.
- Mensajes de commit que cuenten qué hace el programa.

## Clase 6: funciones (completada)

**Qué vio**
- Una función es un pedazo de código con nombre: `function nombre(parámetro) { ... }`; se usa llamándola, `nombre(valor)`.
- Parámetros (lo que la función necesita) y `return` (lo que devuelve).
- `return` solo existe adentro de una función ("illegal return statement" si está afuera).
- `return` vs `console.log`: con `console.log` adentro de la función, la caja que guarda el resultado queda `undefined`.
- Un `return` devuelve una sola cosa: para unir texto y números se usa `+` (con coma devolvía solo la última pieza).
- Una función debe usar sus parámetros, no cajas de afuera.

**Qué logró**
- `calcularDiasQueFaltan(fecha)`: recibe una fecha y devuelve los días redondeados.
- `armarMensaje(dias, nombreEvento)`: devuelve el mensaje que corresponde a los días (pasó, hoy, 1 día, ya casi, uff, faltan X).
- Programa principal corto: calcula los días con una función, arma el mensaje con la otra y lo muestra.
- Limpió `script.js` de las cuentas y pruebas viejas.
- Commit y push de la clase 6 hechos por él.

**Qué le costó**
- Entender que `return` y `console.log` no son lo mismo (vio `undefined`).
- Escribir `return` fuera de una función, y las llaves al mover la cadena `if` adentro de `armarMensaje` (cerró la función demasiado abajo).
- Pasar los datos correctos a la función: pasó `cumple` (una fecha) en vez de los días, y `diasRedondeados` (cuenta vieja) en vez de `diasQueFaltan`.
- Comparar con cajas de afuera en vez del parámetro.
- Se frustró varias veces: los mensajes más cortos y un paso a la vez le funcionan mejor.

**Pendiente**
- Responder el chequeo de las clases 5 y 6 (por qué `&&` en el rango y `||` en el fin de semana; para qué sirve una función; `return` vs `console.log`; qué es un parámetro).
- Usar `nombreEvento` en algún mensaje (por ejemplo "Faltan 50 días para Mi cumple"); hoy el parámetro no se usa.
- Mostrar los días también en `Uff, falta un montón`; pulir `Falta 1 día`.
- Dejar el aviso de fin de semana también dentro de una función (opcional).
- Nombres de variables: minúscula (`evento`), sin tildes; fechas con formato `"2027-04-15"`.

## Clase 7: arrays y loops (completada, falta el chequeo y la limpieza)

**Qué vio**
- Array: una lista entre corchetes `[ ]`; el primer elemento está en la posición 0; `lista.length` dice cuántos hay.
- `for (let i = 0; i < lista.length; i++)`: repite un bloque para cada elemento; `i` es la posición y cambia en cada vuelta (por eso `let`).
- Dos listas "en paralelo" (nombres y fechas): la posición `i` de cada una corresponde al mismo evento.
- Formato de fechas: `new Date("25/12/2026")` da `Invalid Date` y `"07/10/2027"` se lee como mes/día; funciona `"2026/12/25"` (año/mes/día).
- Una caja no se puede declarar dos veces con el mismo nombre (`has already been declared`).

**Qué logró**
- Listas `nombres` y `fechas` con 3 eventos y un `for` que, por cada uno, calcula los días con `calcularDiasQueFaltan(new Date(fechas[i]))` y arma el mensaje con `armarMensaje(...)`.
- Modificó `armarMensaje` para que el último caso diga `Faltan X días para <evento>`.
- Resolvió llaves mal cerradas en la función y en el `for`.

**Qué le costó**
- Escribir un `return` suelto, afuera de una función (3 veces); cuesta ver que el cambio va en una línea que ya existe, en `armarMensaje`.
- Repetir el bloque entero una vez por evento, en vez de usar una sola lista y un solo `for`.
- Llaves: `}` en vez de `{`, y perder la que cierra la función al borrar líneas.
- Se frustró con los ejercicios de "completar los huecos": pidió que no se le den esqueletos con huecos, sino pistas en palabras. Se frenó al hacer commit y push.

**Pendiente**
- Responder el chequeo de las clases 5, 6 y 7 (array y posición 0; qué hace el `for` y para qué sirve `i`; por qué dos listas en paralelo; `&&` vs `||`; `return` vs `console.log`).
- Limpiar `script.js`: sacar los `console.log` de prueba (nombres[0], nombres.length, el primer `for`, los `new Date` del experimento) y decidir si siguen las líneas del evento único.
- Los mensajes `Uff, falta un montón` y `¡Ya casi!` no dicen de qué evento son; usar `nombreEvento` también ahí.
- Practicar el ciclo `git status`, `git add`, `git commit -m`, `git push` sin ayuda: hoy se trabó.
- Nombres de variables en minúscula y sin tildes (`diasQueFaltanPara`); fechas con formato año/mes/día.

## Clase 8: objetos (completada)

**Qué vio**
- Un objeto agrupa datos con etiquetas: `{ nombre: "Koko", edad: 3 }`; se lee con `objeto.etiqueta`.
- Un objeto `const` se puede modificar por dentro (`mascota.edad = 4`); lo que `const` impide es reemplazar la caja entera.
- Lista de objetos: `lista[i].etiqueta` (primero la posición, después la etiqueta). `lista.etiqueta` da `undefined`.
- JavaScript distingue mayúsculas y minúsculas en las etiquetas (`Emoji` no es `emoji`).

- Para encontrar "el menor" se usa `let` y un `for`: se arranca con el primer elemento y, si otro es menor, se reemplaza. Con objetos se guarda el objeto entero (`masCerca`), y al final se piden sus etiquetas.

**Qué logró**
- Una sola lista, `TresFechasImportantes`, con 3 objetos (Navidad, Año Nuevo, Cumple Eze), cada uno con `nombre`, `Fecha` y `Emoji`.
- Un `for` que usa `calcularDiasQueFaltan` y `armarMensaje` con los datos de cada objeto y muestra el mensaje con el emoji.
- Encontró el evento más cercano comparando la etiqueta `Fecha` (las fechas con año primero se comparan bien como texto) y lo muestra: `El evento más cercano es <nombre> <emoji>`.
- Commits y push de la clase 8 hechos por él.

**Qué le costó**
- Armar un solo objeto con las tres etiquetas juntas (primero hizo un objeto por etiqueta) y una sola lista con los tres (primero hizo una lista por evento).
- Detalles de sintaxis: el `=` después del nombre (`const Navidad = {`), las comas entre objetos, las llaves.
- Mezclar el ejemplo de la clase con su código (copió `edad`, `precios`, etc.); funciona mejor probar el ejemplo solo y después adaptarlo.
- Pedir una etiqueta del objeto como si fuera una caja suelta (`Emoji` en vez de `masCerca.Emoji`).
- Se frustró y pidió que se le diga la línea cuando ya había intentado muchas veces; se le mostró la pieza que faltaba y después explicó con sus palabras.
- Pasó varios intentos con mensajes de error; cortó una vez para dormir y retomó otro día.

**Pendiente de clases anteriores**
- Responder el chequeo de las clases 5, 6, 7 y 8.
- Limpiar `script.js`: borrar las listas viejas `nombres` y `fechas`, el `for` viejo y el evento único (`Evento`, `cumple`); `DiasQueQuedan` repite los datos de `TresFechasImportantes`, usar una sola lista.
- `Uff, falta un montón` y `¡Ya casi!` no dicen de qué evento son.
- Practicar él solo `git add`, `git commit -m`, `git push`.
- Nombres de variables en minúscula y sin tildes (`diasQueFaltanPara`); etiquetas `fecha` y `emoji` en minúscula como en la misión.

## Próxima clase
Clase 9: pedir datos al usuario y validar. Misión: que el usuario ingrese su evento y fecha, y mostrar un error amigable si la fecha es inválida o el nombre está vacío.
