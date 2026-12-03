# Mini auditoría y campaña de instalación — agntia-seguros
Fecha 2026-12-03. Auditoría estática, sin tests ejecutados ni instalación real.

## Hallazgo y brecha propia
README dice documental, pero package.json enumera packages/contracts, domain, runtime, sdk, identity, integrations, persistence y apps/api: auditar código real antes de crear scaffold.

## Campaña de código en este repositorio
- P0 AUDIT: main y ramas exclusivas, SHAs, archivos, scripts, SDK/API, CI y contratos. Comparar agente SOLO en lectura; documentar rutas y hunks antes de codificar.
- P1 MANIFEST: ontología, dominio, SOPs, capacidades y estados DECLARED/INSTALLED/CONNECTED/VERIFIED/ENABLED, sin confundir documentación con runtime.
- P2 INSTALL: reutilizar código y construir SDK/adapter/instalador idempotente solo donde falte, con dry-run, healthcheck y rollback.
- P3 CONNECT: matriz Composio/MCP/API directa por capacidad, scopes, cuentas manuales, secretos, proveedores y pruebas; opt-in sin credenciales.
- P4 CERT: typecheck/build/tests, paquete en consumidor temporal, contrato, multitenancy, fail-closed, rollback y GO/NO_GO.

## Encargo Codex
Trabaja exclusivamente en agntia-seguros. Ejecuta primero P0 y contrasta README con implementación; enumera patchsets y archivos, evita duplicados. Implementa cambios seguros locales y documenta comandos de instalación, evidencia y bloqueos. Nunca modifiques agente, ni despliegues ni habilites efectos reales. Si el padre carece de interfaz necesaria, describe el contrato requerido y marca NO_GO.

## Macroturno de código · 2026-12-03

- Base inspeccionada: `3c2cf115aa48bd773add1d93fdc3b576d7a5604a`.
- Paquete declarativo: `@agntia-install/agntia-seguros`, en `integration/agente-module`. Expone el manifiesto y calcula huellas de artefactos previamente construidos. El host conserva registro, identidad, permisos, auditoría y ejecución.
- Fuentes reutilizadas: `packages/sdk/src/index.ts`, `packages/contracts/src/index.ts`.
- Estado: DECLARED. Pendientes las pruebas en consumidor aislado, la certificación y la decisión GO/NO_GO.
- Pendiente de integración: certificar los tarballs compilados y las declaraciones en el consumidor. El registro y la autorización del bridge requieren wiring en el host.

### Conectores y acciones manuales

- **Fuentes de producto y operador autorizado**. Proveedor, cuenta, scopes, permisos, secretos y prueba controlada se deben fijar con el operador tras elegir el adaptador. Estado DECLARED. Sin credenciales configuradas.

### Empaquetado y rollback

Construir el paquete declarativo con `npm pack ./integration/agente-module --ignore-scripts`. En el macroturno de verificación, instalar el tarball en un consumidor temporal e importar `@agntia-install/agntia-seguros`. Para revertir el ensayo, quitar la dependencia y restaurar el lockfile desde el punto de partida del consumidor. Los artefactos de servicio usan sus mecanismos nativos. La huella SHA-256 identifica bytes y requiere cotejo con procedencia fiable antes de instalar.

El SDK y los contratos de Seguros comparten nombres de paquete con otras verticales. Usar un consumidor aislado hasta fijar la estrategia de coexistencia del host.

Para el conjunto de servicio, con las dependencias de desarrollo del workspace ya disponibles, usar `node integration/agente-module/pack-service.mjs <directorio-de-salida-nuevo>`. El script compila ESM/tipos en staging, resuelve referencias de workspace a las versiones del conjunto y empaqueta los tarballs sin scripts de ciclo de vida. Instalar el conjunto completo en el consumidor temporal. Conservar su lockfile para repetir el ensayo.

## Macroturno de verificación · 2026-12-03

- **GO condicionado.** Typecheck, 133 tests y empaquetado ESM aprobados. SDK y contratos instalados e importados en consumidor separado.
- Base de campaña en GitHub: `a242bb34bc4af4897593d4ed27c5ddc827ada8f4`.
- Evidencia común: Empaquetado npm del módulo declarativo, instalación offline en un consumidor temporal, importación ESM, estados deshabilitados, huellas reproducibles con ficheros sintéticos, rechazo de entradas inválidas y retirada del paquete comprobados.
- Pendiente: Resolver coexistencia con Marketing y Branding, validar revisión humana y permisos del host.
- La calificación corresponde al alcance indicado. La integración con el registro y las autorizaciones de agente queda pendiente. Sin cambios de estado en el host, conectores reales ni despliegue.
