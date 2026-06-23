# Guía Rápida - TURISMO ARMONÍA App

## Para Ejecutar la Aplicación

### 1. Terminal - Posicionarse en la carpeta del proyecto
```bash
cd c:\Users\LAB\Downloads\transporteApp
```

### 2. Iniciar el servidor de desarrollo
```bash
npm start
```

Espera a que veas:
```
Local: http://localhost:4200/
press h + enter to show help
```

### 3. Abrir en navegador
Abre tu navegador en: **http://localhost:4200/**

---

## Flujo de Prueba Completo

### Paso 1: Búsqueda
1. Selecciona **Origen**: LIMA
2. Selecciona **Destino**: HUANUCO
3. Selecciona **Fecha**: Cualquier fecha futura
4. Selecciona **Pasajeros**: 2 pasajeros
5. Haz clic en **"Buscar viajes"**

### Paso 2: Seleccionar Bus
1. Verás 4 buses disponibles
2. Haz clic en **"Comprar"** en cualquier bus
3. Se abre la página de selección de asientos

### Paso 3: Seleccionar Asientos
1. Haz clic en 2 asientos verdes (debe seleccionar exactamente 2 porque elegiste 2 pasajeros)
2. Los asientos seleccionados cambiarán a azul
3. Verás el total calculado
4. Haz clic en **"Continuar"**

### Paso 4: Información de Pasajeros
1. Completa el formulario para cada pasajero:
   - Nombre completo
   - DNI (números)
   - Email
   - Teléfono
2. Si hay múltiples pasajeros, verás tabs para cambiar entre ellos
3. Haz clic en **"Continuar"**

### Paso 5: Seleccionar Método de Pago
1. Elige un método de pago:
   - Tarjeta de crédito
   - Tarjeta de débito
   - Transferencia
2. Verás el resumen completo en el lado derecho
3. Haz clic en **"Confirmar compra"**

### Paso 6: Confirmación
1. Verás ✓ "¡Compra exitosa!"
2. Número de reserva único (ejemplo: BUS123456789)
3. Resumen completo con:
   - Ruta (empresa y buses)
   - Pasajeros
   - Asientos seleccionados
   - Total pagado
4. Opciones:
   - **Descargar boleto**: Descarga tu boleto
   - **Nueva búsqueda**: Regresa al inicio para nueva compra

---

## Navegación Rápida

| Página | URL | Descripción |
|--------|-----|-------------|
| Búsqueda | `/search` | Selecciona ruta y fecha |
| Buses | `/buses` | Elige bus de los disponibles |
| Asientos | `/seats` | Selecciona asientos del bus |
| Pasajeros | `/passengers` | Ingresa datos de pasajeros |
| Pago | `/payment` | Elige método de pago |
| Confirmación | `/confirmation` | Resumen final y número de reserva |

---

## Datos de Prueba

### Ciudades disponibles
- LIMA
- HUANUCO
- TINGO MARIA
- PUCALLPA
- CERRO DE PASCO
- TARMA
- HUANCAYO

### Buses simulados
- BUS001 - Expreso Tours - 08:00 a 14:30
- BUS002 - Expreso Tours - 10:30 a 17:00
- BUS003 - Turismo Armonía - 14:00 a 20:30
- BUS004 - Turismo Armonía - 16:00 a 22:30

### Para Pasajeros
Puedes usar datos ficticios:
- Nombre: Juan Pérez
- DNI: 12345678
- Email: juan@ejemplo.com
- Teléfono: 912345678

---

## Requisitos Cumplidos

✅ Búsqueda de buses por origen, destino, fecha y pasajeros
✅ Listado de buses disponibles con horarios y precios
✅ Selección interactiva de asientos
✅ Formulario de datos de pasajeros
✅ Selección de método de pago
✅ Confirmación con número de reserva
✅ Diseño según prototipos (colores, layout, iconos)
✅ Responsive y funcional
✅ Compilación exitosa sin errores críticos

---

## Notas Técnicas

- La aplicación usa **simulación de datos** (no conecta a backend real)
- Los buses y asientos se generan aleatoriamente en cada búsqueda
- El número de reserva se genera automáticamente
- Los métodos de pago son simulados (no procesan transacciones reales)
- La aplicación está lista para conectar a un API backend real
