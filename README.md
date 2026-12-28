# Catálogo de libros con carrito

Catálogo de una librería con buscador, filtro por género, orden por precio, paginación y carrito lateral.

Ejercicio BS-V2 de Diseño de Interfaces Web · Bootstrap y Vue.js · Dani Satorre

## Instalación y ejecución

Hace falta Node.js en versión LTS.

```bash
npm install
npm run dev
```

Después, abre http://localhost:5173.

## Estructura de componentes

```
src/
├── main.js                Carga Bootstrap y monta la aplicación
├── App.vue                Dueño del estado: filtros, página y carrito
├── components/
│   ├── Buscador.vue       Texto, género y orden (v-model)
│   ├── ListaLibros.vue    Rejilla de libros o «No hay resultados»
│   ├── TarjetaLibro.vue   Un libro con su portada y su botón
│   ├── Paginacion.vue     Páginas del catálogo
│   └── Carrito.vue        Offcanvas con cantidades y total
├── data/libros.json       Los 14 libros
└── utils/
    ├── almacen.js         Lee y guarda el carrito en localStorage
    └── precio.js          Formato en euros
```

Los datos bajan por props y los cambios suben con `emit`: `TarjetaLibro` → `ListaLibros` → `App`.

## Decisiones

- **`computed` para filtrar y para el total:** solo se recalculan cuando cambia algo de lo que dependen.
- **Búsqueda sin tildes:** se normaliza el texto para que «garcia» encuentre «García».
- **El carrito no modifica sus props:** emite `cambiar` y `quitar`, y `App` actualiza los datos.
- **Portadas con CSS:** el color está en el JSON, así no se usan imágenes con derechos.
- Los precios son orientativos.

## Uso de IA y código externo

Los datos de ejemplo y parte de este README se han generado con IA.

La IA tambien me ha ayudado a realizar alguna parte del código del componente de la paginación.

Documentación oficial de las herramientas:

- Bootstrap: https://getbootstrap.com/docs
- Vue.js: https://vuejs.org/guide
