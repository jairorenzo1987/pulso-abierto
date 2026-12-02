
# Pulso Abierto

## Descripción del proyecto

Pulso Abierto es una aplicación web desarrollada para consultar y visualizar precios actualizados de criptomonedas mediante la API pública de CoinGecko.

El proyecto fue desarrollado progresivamente durante los cuatro módulos de la asignatura Programación Web de la carrera Técnico Superior en Programación de Teclab.

## Funcionalidades

- Consulta de precios de Bitcoin, Ethereum y Solana.
- Visualización de cotizaciones en dólares y euros.
- Búsqueda y filtrado de criptomonedas.
- Navegación entre la página principal y las páginas de detalle.
- Selección y eliminación de criptomonedas favoritas.
- Persistencia de favoritos mediante almacenamiento local.
- Validación de formularios.
- Gestión de estados de carga, resultados y errores.
- Diseño adaptable a diferentes tamaños de pantalla.

## Tecnologías utilizadas

- HTML5.
- CSS3.
- React.
- TypeScript.
- Vite.
- React Router.
- Zustand.
- API pública de CoinGecko.
- Vitest.
- React Testing Library.
- ESLint.
- Git y GitHub.
- Vercel.

## Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js compatible con Vite 8.
- npm.
- Git.
- Conexión a Internet para consultar la API de CoinGecko.

## Instalación del proyecto

Clonar el repositorio:

```bash
git clone https://github.com/jairorenzo1987/pulso-abierto.git
```

Ingresar al directorio del proyecto:

```bash
cd pulso-abierto
```

Instalar las dependencias:

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

Acceder desde el navegador a:

http://localhost:5173/

## Pruebas automatizadas

```bash
npm run test
```

Las pruebas verifican el servicio de consulta de criptomonedas y el comportamiento de la página principal, incluyendo la gestión de favoritos, los estados de carga y el tratamiento de errores.

## Análisis estático del código

```bash
npm run lint
```

Este comando permite verificar el cumplimiento de las reglas de calidad del código mediante ESLint.

## Compilación para producción

```bash
npm run build
```

Los archivos generados para producción se almacenan en el directorio `dist`.

## Vista previa de producción

```bash
npm run preview
```

Acceder desde el navegador a:

http://localhost:4173/

## Mejora de mantenibilidad — Módulo 4

### Problema identificado

La página principal concentraba responsabilidades relacionadas con la presentación de la interfaz y el filtrado de criptomonedas, dificultando la lectura y el mantenimiento del componente.

### Modificación realizada

Se separó la lógica de filtrado de criptomonedas de la página principal, trasladándola al archivo `src/utils/filtrarCriptomonedas.ts`.

Esta modificación permitió organizar mejor el código, separar responsabilidades y facilitar futuras tareas de mantenimiento, sin incorporar nuevas funcionalidades principales.

### Verificación de la modificación

Después de realizar la modificación se ejecutaron las pruebas automatizadas, la compilación del proyecto y las comprobaciones funcionales correspondientes.

Los resultados fueron satisfactorios y se comprobó que las funcionalidades existentes continuaron operando correctamente.

## Control de versiones

El proyecto utiliza Git para el control de versiones y GitHub como repositorio remoto.

El archivo `.gitignore` excluye las dependencias instaladas, los archivos generados durante la compilación y las configuraciones locales que no deben formar parte del repositorio.

Repositorio:

https://github.com/jairorenzo1987/pulso-abierto

## Variables de entorno

La versión actual no requiere configurar variables de entorno ni claves privadas para consultar la API pública de CoinGecko.

## Despliegue en producción

La aplicación fue publicada mediante Vercel, utilizando el repositorio de GitHub como origen del código fuente.

Configuración del despliegue:

- Rama principal: main.
- Tecnología: Vite.
- Comando de compilación: npm run build.
- Directorio de salida: dist.
- Instalación de dependencias: automática.

URL pública de la aplicación:

https://pulso-abierto-six-pi.vercel.app

## Verificación final

Fecha: 1 de diciembre de 2026.

| Comprobación | Resultado |
| --- | --- |
| Pruebas automatizadas | 6 de 6 aprobadas |
| Archivos de pruebas | 2 de 2 aprobados |
| Análisis estático con ESLint | Sin errores ni advertencias |
| Compilación para producción | Exitosa |
| Vista previa local | Funcionamiento correcto |
| Publicación en GitHub | Exitosa |
| Despliegue en Vercel | Exitoso |
| Carga de la aplicación publicada | Correcta |
| Consulta de precios | Correcta |
| Navegación entre páginas | Correcta |
| Selección y eliminación de favoritos | Correcta |
| Persistencia de favoritos | Correcta |
| Actualización de la página de detalle | Correcta |
| Formulario y validaciones | Correctos |
| Adaptación a dispositivos móviles y computadoras | Correcta |

La versión final de Pulso Abierto fue compilada, evaluada y publicada satisfactoriamente, conservando las funcionalidades desarrolladas durante los módulos anteriores.

## Autor

Jairo Alvarez.

Carrera: Técnico Superior en Programación.

Institución: Teclab.

Asignatura: Programación Web.

Actividad Práctica Integradora — Módulo 4.

Año: 2026.
