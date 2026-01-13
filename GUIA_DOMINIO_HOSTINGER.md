# Guía: Conectar Dominio Hostinger con Firebase Hosting

## 📋 Resumen de lo que necesitas hacer:

Necesitas hacer **3 cambios** en los DNS de Hostinger:

1. **Modificar** el registro CNAME de `www`
2. **Eliminar** el registro A de `@` (dominio raíz)
3. **Agregar** 2 nuevos registros para el dominio raíz (`@`)

---

## 🔧 PASOS DETALLADOS EN HOSTINGER:

### **PASO 1: Modificar el registro CNAME de `www`**

**Lo que tienes ahora:**
```
Tipo: CNAME
Nombre: www
Contenido: selvavivaamazon.com
TTL: 300
```

**Lo que necesitas cambiar a:**
```
Tipo: CNAME
Nombre: www
Contenido: selvaviva-1632d.web.app
TTL: 300 (puedes dejarlo igual)
```

**Cómo hacerlo:**
1. Busca el registro CNAME que dice `www` con contenido `selvavivaamazon.com`
2. Haz clic en **"Editar"** o el icono de editar
3. Cambia el **Contenido** de `selvavivaamazon.com` a `selvaviva-1632d.web.app`
4. Guarda los cambios

---

### **PASO 2: Eliminar el registro A de `@` (dominio raíz)**

**Lo que tienes ahora:**
```
Tipo: A
Nombre: @
Contenido: 84.32.84.32
TTL: 50
```

**Qué hacer:**
1. Busca el registro A que dice `@` con contenido `84.32.84.32`
2. Haz clic en **"Borrar"** o el icono de eliminar
3. Confirma la eliminación

**⚠️ IMPORTANTE:** Este registro debe eliminarse para que Firebase pueda verificar el dominio.

---

### **PASO 3: Agregar registro A para el dominio raíz (`@`)**

**Lo que necesitas agregar:**
```
Tipo: A
Nombre: @
Contenido: 199.36.158.100
TTL: 300 (o el que prefieras)
```

**Cómo hacerlo:**
1. Busca el botón **"Agregar registro"** o **"Add Record"** en Hostinger
2. Selecciona el tipo **A**
3. En **Nombre**, escribe `@` (o déjalo vacío si Hostinger usa @ automáticamente)
4. En **Contenido** o **Valor**, escribe: `199.36.158.100`
5. En **TTL**, puedes usar `300` o `3600`
6. Guarda el registro

---

### **PASO 4: Agregar registro TXT para verificación**

**Lo que necesitas agregar:**
```
Tipo: TXT
Nombre: @
Contenido: hosting-site=selvaviva-1632d
TTL: 300 (o el que prefieras)
```

**Cómo hacerlo:**
1. Busca el botón **"Agregar registro"** o **"Add Record"** en Hostinger
2. Selecciona el tipo **TXT**
3. En **Nombre**, escribe `@` (o déjalo vacío si Hostinger usa @ automáticamente)
4. En **Contenido** o **Valor**, escribe exactamente: `hosting-site=selvaviva-1632d`
5. En **TTL**, puedes usar `300` o `3600`
6. Guarda el registro

---

## ✅ REGISTROS FINALES QUE DEBES TENER EN HOSTINGER:

Después de hacer los cambios, deberías tener:

```
✅ CNAME    www                    selvaviva-1632d.web.app         300
✅ A        @                      199.36.158.100                  300
✅ TXT      @                      hosting-site=selvaviva-1632d    300
✅ CAA      @                      (todos los que ya tienes - déjalos)
```

---

## ⚠️ NOTAS IMPORTANTES:

1. **Los registros CAA se quedan:** NO elimines los registros CAA que ya tienes. Son para certificados SSL y están bien.

2. **Tiempo de propagación:** Los cambios DNS pueden tardar entre **15 minutos y 48 horas** en propagarse. Normalmente toma 1-2 horas.

3. **Verificación en Firebase:** Después de hacer los cambios en Hostinger:
   - Ve a la consola de Firebase: https://console.firebase.google.com/project/selvaviva-1632d/hosting
   - Haz clic en "Verificar" en el dominio personalizado
   - Firebase verificará automáticamente cuando los DNS estén configurados correctamente

4. **SSL Automático:** Firebase configurará automáticamente el certificado SSL una vez que los DNS estén verificados. Esto puede tardar hasta 24 horas.

---

## 🔍 CÓMO VERIFICAR QUE LOS CAMBIOS SE APLICARON:

Después de hacer los cambios en Hostinger (espera al menos 10-15 minutos), puedes verificar con estos comandos en tu terminal:

```bash
# Verificar el CNAME de www
nslookup www.selvavivaamazon.com

# Verificar el registro A del dominio raíz
nslookup selvavivaamazon.com

# Verificar el registro TXT
nslookup -type=TXT selvavivaamazon.com
```

---

## 📝 RESUMEN RÁPIDO - Lo que debes hacer:

1. ✅ **Modificar** CNAME `www`: cambiar `selvavivaamazon.com` → `selvaviva-1632d.web.app`
2. ✅ **Eliminar** registro A `@` con valor `84.32.84.32`
3. ✅ **Agregar** registro A `@` con valor `199.36.158.100`
4. ✅ **Agregar** registro TXT `@` con valor `hosting-site=selvaviva-1632d`
5. ✅ **Dejar** todos los registros CAA (no los elimines)
6. ⏳ **Esperar** 1-2 horas para que se propaguen los DNS
7. ✅ **Verificar** en Firebase haciendo clic en "Verificar" en la consola

---

## 🆘 Si tienes problemas:

- **No puedes encontrar el botón "Agregar registro":** Busca en la sección "DNS" o "DNS Zone" de tu panel de Hostinger
- **Los cambios no se aplican:** Espera más tiempo (hasta 48 horas) y verifica con los comandos nslookup
- **Firebase no verifica:** Asegúrate de que los valores estén exactamente como se indican arriba (sin espacios extra)

