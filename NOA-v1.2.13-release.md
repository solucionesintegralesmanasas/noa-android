## NOA v1.2.13 — Relevo de conductor, verificación 2FA y PDF del contrato laboral

App de **Transportes Sin Barreras** para Android (Vue + Capacitor).

> Esta versión suma el **relevo de conductor** en el detalle del proyecto: el vehículo puede tener turnos el mismo día y cada conductor entra con su propia hoja de control. También activa la **verificación real del doble factor** (antes la pantalla no validaba nada) con códigos de recuperación, permite **descargar el contrato laboral en PDF** y aclara el **mantenimiento preventivo recurrente** del vehículo.

---

### ✨ Novedades

- **Relevo de conductor**: en el detalle del proyecto, el botón **Relevo** abre un modal para elegir al conductor entrante. El vehículo suma el turno, se abre su hoja de control del día y la planilla del saliente **no se cierra**; el listado marca el tramo con la pastilla `Turno N`. Requiere permisos de proyectos y de hojas de control.
- **Verificación 2FA real**: si la cuenta tiene doble factor activo, el inicio de sesión ya no entra directo al dashboard. La app pide el código y lo canjea contra el servidor; solo entonces se emite la sesión definitiva.
- **Códigos de recuperación**: el campo de verificación acepta tanto el código de 6 dígitos de la aplicación autenticadora como un código de recuperación, para no quedar fuera si se pierde el teléfono.
- **Contrato laboral en PDF**: botón **Descargar PDF** en el listado y en el detalle de contratos laborales, con el guardado en `Descargas/NOA` de la app.
- **Mantenimiento preventivo explicado**: la proyección avisa cuando el vehículo no tiene preventivos registrados (los hitos se calculan desde 0), muestra el hito cumplido y aclara que cada plan es un intervalo recurrente que nunca se da por terminado.

---

### 🛠️ Correcciones

- **Planilla del día con relevo**: cuando hay dos hojas del mismo día (el saliente cerrado y el entrante abierto), la app opera la **abierta** y no la primera que aparezca.
- **Proyectos con conductores retirados**: las filas del histórico ya no cuentan como duplicadas ni bloquean el guardado por datos incompletos.
- **Planillas retiradas**: la sincronización del proyecto conserva el historial y no borra asignaciones.
- **Accesibilidad**: los iconos decorativos nuevos quedan con `aria-hidden`; el conteo de la auditoría vuelve al nivel anterior.

---

### 📲 Cómo actualizar

1. Descarga `NOA-v1.2.13.apk` desde este Release.
2. Instálalo encima de la versión actual **sin desinstalar**: conservas tus datos y tu sesión.
3. Si Android lo pide, permite **instalar apps desconocidas** para este origen.
4. Abre NOA. La app también puede ofrecerte la actualización automáticamente.

Para verificar la descarga, compara el SHA256 con el archivo `NOA-v1.2.13.apk.sha256.txt` adjunto.

---

### 📋 Requisitos

- Android 7.0 o superior.
- Conexión al servidor `https://apinoa.transportessinbarreras.com/api/v1/`.
- Permisos: **ubicación** (incluida en segundo plano), **notificaciones**, **ejecución en segundo plano** e **instalación de paquetes**.

---

### 🔍 Verificación técnica

| Campo | Valor |
|---|---|
| `applicationId` | `com.transportessinbarreras.noa` |
| `versionName` | `1.2.13` |
| `versionCode` | `21` (base de `build.gradle` 20 + 1) |
| Firma | Release |
| Servidor | `https://apinoa.transportessinbarreras.com/api/v1/` |

- Pruebas unitarias: 232 en verde (19 archivos).
- Build web correcto; `totalJS` 2945.4 kB (+9.2 kB, +0.31 %), `totalCSS` 292.1 kB (sin cambios), `indexJS` 145.6 kB (sin cambios).
- Accesibilidad sin regresiones: `<i>` decorativo sin `aria-hidden` 948 (=), `<label>` sin `for` 91 (=).
- Compilación nativa y firma: las realiza el CI (`android-release.yml`) al publicar el tag.
