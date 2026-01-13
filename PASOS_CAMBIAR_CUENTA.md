# Pasos para Cambiar de Cuenta en Firebase

## ✅ Paso 1: Cerrar Sesión (YA COMPLETADO)

Ya cerraste sesión de las cuentas anteriores:
- viajescuscoperu@gmail.com
- vinixv390@gmail.com

## 🔐 Paso 2: Iniciar Sesión con tu Cuenta Correcta

Ahora ejecuta este comando en tu terminal:

```bash
firebase login
```

Este comando:
1. Abrirá tu navegador web automáticamente
2. Te pedirá que selecciones o ingreses tu cuenta de Google (Gmail) correcta
3. Te pedirá permisos para acceder a Firebase
4. Una vez autorizado, volverá a la terminal mostrando que la autenticación fue exitosa

**Si tienes múltiples cuentas de Google:**
- Selecciona la cuenta que quieras usar para este proyecto
- O usa una cuenta en modo incógnito si prefieres

## ✅ Paso 3: Verificar que Estás Logueado Correctamente

Después de iniciar sesión, verifica:

```bash
firebase projects:list
```

Esto mostrará todos los proyectos de Firebase asociados a la cuenta con la que iniciaste sesión.

## ✅ Paso 4: Verificar que el Proyecto Está Configurado

Asegúrate de que el proyecto `selvaviva-1632d` esté en la lista y luego ejecuta:

```bash
firebase use selvaviva-1632d
```

O simplemente:

```bash
firebase use
```

Esto configurará Firebase para usar el proyecto correcto.

## 🚀 Paso 5: Continuar con el Deploy

Una vez que estés logueado con la cuenta correcta y el proyecto configurado, puedes proceder con:

```bash
pnpm build
pnpm firebase:deploy
```

---

## 📝 Notas Importantes

- **Múltiples cuentas**: Si tienes acceso al proyecto `selvaviva-1632d` desde otra cuenta, asegúrate de iniciar sesión con esa cuenta.
- **Permisos**: Asegúrate de que la cuenta con la que inicies sesión tenga permisos para desplegar en el proyecto Firebase.
- **Verificación**: Después de iniciar sesión, siempre verifica con `firebase projects:list` que puedes ver tu proyecto.

