# Aplicación Móvil TURISMO ARMONÍA - Venta de Boletas

## Descripción

Aplicación móvil desarrollada con **Ionic 8** y **Angular 20** para optimizar y digitalizar el proceso de venta de boletas de la empresa de transporte "TURISMO ARMONÍA".

## Características Implementadas

### 1. **Página de Búsqueda** (`/search`)
- Interfaz para seleccionar origen y destino
- Selector de fecha de viaje
- Selector de número de pasajeros (1-10)
- Conexión con los prototipos mostrados

### 2. **Página de Buses Disponibles** (`/buses`)
- Listado de buses disponibles
- Información de horarios (salida/llegada)
- Servicios disponibles (WiFi, snack, baño)
- Precio por pasajero
- Botón "Comprar" para seleccionar un bus

### 3. **Página de Selección de Asientos** (`/seats`)
- Grid de asientos interactivo
- Visualización de asientos disponibles (verde), ocupados (rojo) y seleccionados (azul)
- Validación: solo permite seleccionar el número exacto de asientos según pasajeros
- Resumen de asientos y total de precio

### 4. **Página de Información de Pasajeros** (`/passengers`)
- Formulario para cada pasajero
- Campos: Nombre, DNI, Email, Teléfono
- Navegación entre pasajeros con tabs
- Validación de todos los campos antes de continuar

### 5. **Página de Pago** (`/payment`)
- Resumen completo de la compra
- Información de pasajeros
- Selección de método de pago:
  - Tarjeta de crédito
  - Tarjeta de débito
  - Transferencia
- Resumen del lado derecho con total y asientos

### 6. **Página de Confirmación** (`/confirmation`)
- Número de reserva generado
- Resumen de la compra completada
- Información de todos los pasajeros
- Botón para descargar boleto
- Opción para nueva búsqueda

## Servicios Creados

### `BusService` (`src/app/services/bus.service.ts`)
- Gestión de búsqueda de buses
- Obtención de buses disponibles (simulados)
- Obtención de asientos del bus
- Almacenamiento de parámetros de búsqueda
- Selección de bus actual

### `BookingService` (`src/app/services/booking.service.ts`)
- Inicialización de reserva
- Gestión de asientos seleccionados
- Gestión de información de pasajeros
- Cálculo de total de compra
- Confirmación de compra (simulada)
- Métodos de pago

## Estructura de Rutas

```
/                  → Redirige a /search
/search            → Página de búsqueda de buses
/buses             → Listado de buses disponibles
/seats             → Selección de asientos
/passengers        → Información de pasajeros
/payment           → Página de pago
/confirmation      → Confirmación de compra
```

## Flujo de Compra

1. **Búsqueda** → Usuario selecciona origen, destino, fecha y número de pasajeros
2. **Buses Disponibles** → Se muestran los buses y usuario selecciona uno
3. **Asientos** → Usuario selecciona el número exacto de asientos
4. **Pasajeros** → Se ingresa información (Nombre, DNI, Email, Teléfono)
5. **Pago** → Se elige método de pago y se revisa el resumen
6. **Confirmación** → Se genera número de reserva y se confirma la compra

## Características de Diseño

- **Gradiente rojo-naranja** en encabezado (coincide con prototipos)
- **Fondo verde menta** en páginas principales
- **Cards blancas** para contenido
- **Colores de estado para asientos**:
  - Verde (#5cb85c) = Disponible
  - Azul (#5b9bd5) = Seleccionado
  - Rojo (#d9534f) = Ocupado
- **Responsive**: Funciona en móviles y tablets

## Datos Simulados

### Ciudades Disponibles
- LIMA
- HUANUCO
- TINGO MARIA
- PUCALLPA
- CERRO DE PASCO
- TARMA
- HUANCAYO

### Buses Simulados
- BUS001 - Expreso Tours - 08:00 → 14:30
- BUS002 - Expreso Tours - 10:30 → 17:00
- BUS003 - Turismo Armonía - 14:00 → 20:30
- BUS004 - Turismo Armonía - 16:00 → 22:30

### Asientos
- 32 asientos totales (2 bloques de 16 asientos cada uno)
- Distribución: 2 columnas x 4 filas por bloque
- Los asientos son generados aleatoriamente disponibles (70% disponibilidad)

## Cómo Usar la Aplicación

### Instalación de Dependencias
```bash
cd c:\Users\LAB\Downloads\transporteApp
npm install
```

### Ejecutar en Desarrollo
```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200/`

### Build de Producción
```bash
npm run build
```

## Archivos Creados/Modificados

### Nuevos Archivos
- `src/app/services/bus.service.ts`
- `src/app/services/booking.service.ts`
- `src/app/seats/seats.page.ts|html|scss`
- `src/app/passengers/passengers.page.ts|html|scss`
- `src/app/payment/payment.page.ts|html|scss`
- `src/app/confirmation/confirmation.page.ts|html|scss`

### Archivos Modificados
- `src/app/app.routes.ts` - Rutas actualizadas
- `src/app/search/search.page.ts|html` - Lógica de búsqueda
- `src/app/home/home.page.ts|html` - Listado de buses

## Tecnologías Utilizadas

- **Angular 20**
- **Ionic 8**
- **TypeScript**
- **RxJS** (observables)
- **SCSS** (estilos)
- **Capacitor** (para versión nativa)

## Estado de la Aplicación

✅ Compilación exitosa
✅ Servidor de desarrollo corriendo
✅ Todas las páginas creadas
✅ Servicios implementados
✅ Rutas configuradas
✅ Estilos aplicados según prototipos

## Notas

- Los datos de buses y asientos son simulados con un retraso de 300-500ms para simular llamadas API
- El número de reserva se genera automáticamente basado en timestamp
- La validación de campos es básica (no está conectada a un backend real)
- Las tarjetas de pago no procesan transacciones reales
