# Guía de Despliegue - Selva Viva a Firebase Hosting

## 📋 Pasos para Desplegar tu Proyecto

### Paso 1: Iniciar Sesión en Firebase con tu Cuenta de Gmail

Ejecuta el siguiente comando en la terminal:

```bash
firebase login
```

Este comando:
- Abrirá tu navegador web automáticamente
- Te pedirá que inicies sesión con tu cuenta de Google (Gmail)
- Te pedirá permisos para acceder a Firebase
- Una vez autorizado, volverá a la terminal mostrando que la autenticación fue exitosa

**Si el navegador no se abre automáticamente**, puedes usar:
```bash
firebase login --no-localhost
```
Esto te dará un código que deberás ingresar en: https://accounts.google.com/o/oauth2/v2/auth

---

### Paso 2: Verificar que Estás Conectado Correctamente

Para verificar que iniciaste sesión correctamente:

```bash
firebase projects:list
```

Esto mostrará todos los proyectos de Firebase asociados a tu cuenta.

---

### Paso 3: Verificar la Configuración del Proyecto

Asegúrate de que estás en el directorio correcto del proyecto:

```bash
cd "C:\Users\vini3\Desktop\Proyectos Tech FIDEPOR\Selva Viva"
```

Verifica que el proyecto Firebase está configurado correctamente:

```bash
firebase use
```

Debería mostrar: `Now using project selvaviva-1632d`

---

### Paso 4: Ejecutar el Proyecto en Modo Desarrollo (Opcional)

Para probar el proyecto localmente en el puerto 3008:

```bash
pnpm dev
```

El proyecto estará disponible en: **http://localhost:3008**

Para detener el servidor de desarrollo, presiona `Ctrl + C` en la terminal.

---

### Paso 5: Construir el Proyecto (Build)

Antes de desplegar, necesitas construir el proyecto para generar la versión optimizada:

```bash
pnpm build
```

Este comando:
- Compilará el proyecto Next.js
- Generará los archivos estáticos en la carpeta `out/`
- Optimizará las imágenes y recursos
- Preparará todo para el despliegue

**Tiempo estimado:** 1-3 minutos dependiendo del tamaño del proyecto.

---

### Paso 6: Probar el Build Localmente (Opcional pero Recomendado)

Antes de desplegar, puedes probar el build localmente:

```bash
pnpm firebase:serve
```

O manualmente:

```bash
firebase serve --only hosting
```

Esto iniciará un servidor local con la versión de producción para que puedas verificar que todo funciona correctamente.

---

### Paso 7: Desplegar a Firebase Hosting

Una vez que hayas verificado que el build funciona correctamente, despliega a Firebase:

```bash
pnpm firebase:deploy
```

O manualmente:

```bash
firebase deploy --only hosting
```

Este comando:
- Subirá los archivos de la carpeta `out/` a Firebase Hosting
- Te mostrará el progreso del despliegue
- Al finalizar, te dará la URL de tu sitio desplegado

**URL del sitio:** `https://selvaviva-1632d.web.app` o `https://selvaviva-1632d.firebaseapp.com`

---

## 🔄 Resumen Rápido de Comandos

### Primera vez (Solo una vez):
```bash
firebase login                    # Iniciar sesión con Gmail
firebase projects:list            # Verificar proyectos
```

### Cada vez que quieras desplegar:
```bash
pnpm build                        # Construir el proyecto
pnpm firebase:deploy              # Desplegar a Firebase
```

### Para desarrollo local:
```bash
pnpm dev                          # Servidor de desarrollo (puerto 3008)
```

### Para probar el build antes de desplegar:
```bash
pnpm build                        # Construir
pnpm firebase:serve               # Probar localmente
```

---

## ⚠️ Notas Importantes

1. **Primera vez**: Solo necesitas hacer `firebase login` una vez. La sesión se mantiene activa hasta que la cierres con `firebase logout`.

2. **Build necesario**: Siempre debes ejecutar `pnpm build` antes de `firebase deploy` para generar los archivos estáticos.

3. **Verificación**: Si quieres cambiar el proyecto de Firebase asociado, usa:
   ```bash
   firebase use selvaviva-1632d
   ```

4. **Despliegue exitoso**: Después del despliegue, Firebase te mostrará la URL de tu sitio. Puede tardar unos minutos en estar completamente disponible.

5. **Errores comunes**:
   - Si `firebase` no se reconoce, asegúrate de que `firebase-tools` esté instalado: `pnpm add -D firebase-tools`
   - Si hay errores de autenticación, vuelve a ejecutar: `firebase login`
   - Si el build falla, revisa los errores en la terminal y corrige los problemas antes de desplegar

---

## 🎯 Comandos Útiles Adicionales

```bash
# Ver el estado actual de Firebase
firebase projects:list

# Ver la configuración actual
firebase use

# Ver el historial de despliegues
firebase hosting:clone

# Cerrar sesión de Firebase (si es necesario)
firebase logout

# Ver ayuda de Firebase
firebase --help
```

