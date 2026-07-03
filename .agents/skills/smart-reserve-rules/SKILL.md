---
name: smart_reserve_development_rules
description: Reglas y directrices de desarrollo para el proyecto FRONT_SMART_RESERVE, incluyendo SOLID, uso de constantes, servicios HTTP, lazy loading y guards.
---

# Reglas de Desarrollo de Smart Reserve

Este documento define las reglas de desarrollo y arquitectura obligatorias para el proyecto Front Smart Reserve.

## Principios Arquitectónicos y SOLID
- **SOLID**: Todos los componentes, directivas, pipes y servicios deben seguir los principios SOLID.
  - **S (Single Responsibility)**: Cada clase/función debe tener una única responsabilidad.
  - **O (Open/Closed)**: Las entidades deben estar abiertas a la extensión pero cerradas a la modificación.
  - **L (Liskov Substitution)**: Los subtipos deben ser sustituibles por sus tipos base.
  - **I (Interface Segregation)**: Crear interfaces específicas en lugar de interfaces de propósito general.
  - **D (Dependency Inversion)**: Depender de abstracciones, no de concreciones (ej. usar inyección de dependencias `inject()`).

## Uso de Constantes (`app.constants.ts`)
- **Centralización**: Todo valor constante, URLs de API, endpoints y mensajes predefinidos deben estar declarados en [app.constants.ts](file:///c:/Users/ingen/OneDrive/Documentos/CEPHAS/CEPHAS_SMART_RESERVE/FRONT_SMART_RESERVE/src/app/shared/constants/app.constants.ts).
- No se deben utilizar strings quemados (hardcoded) en los componentes ni en los servicios para definir endpoints o rutas base.

## Servicios y Comunicación HTTP (`http.service.ts`)
- **Regla Estricta**: Absolutamente todos los servicios que interactúan con el backend deben apoyarse y delegar en el servicio central [HttpService](file:///c:/Users/ingen/OneDrive/Documentos/CEPHAS/CEPHAS_SMART_RESERVE/FRONT_SMART_RESERVE/src/app/core/services/http.service.ts) sin excepción. No se debe inyectar `HttpClient` directamente en otros servicios del negocio.

## Enrutamiento y Lazy Loading (`app.routes.ts`)
- **Lazy Loading**: Para optimizar el rendimiento y la carga del bundle, todas las rutas del proyecto en [app.routes.ts](file:///c:/Users/ingen/OneDrive/Documentos/CEPHAS/CEPHAS_SMART_RESERVE/FRONT_SMART_RESERVE/src/app/app.routes.ts) deben utilizar carga perezosa (`loadComponent` o `loadChildren`).

## Seguridad de Rutas y Guards
- **Restricción de Acceso**: Una vez iniciada la sesión (usuario autenticado) y estando en el Dashboard, no se debe permitir al usuario regresar a la página de Login mediante la URL directa.
- **Implementación**: Se debe utilizar un Guard (ej. `noAuthGuard` en [no-auth.guard.ts](file:///c:/Users/ingen/OneDrive/Documentos/CEPHAS/CEPHAS_SMART_RESERVE/FRONT_SMART_RESERVE/src/app/guards/no-auth.guard.ts)) en la ruta de `/login` para redirigir de forma automática al `/dashboard` si el usuario ya está autenticado.
