# 🚀 Guía de Despliegue en Netlify

## Paso 1: Subir el código a GitHub

Si aún no has subido el código, necesitas autenticarte con GitHub:

```bash
# Verificar que el repositorio remoto esté configurado
git remote -v

# Si todo está listo, hacer push
git push -u origin main
```

**Nota:** Si Git te pide autenticación, puedes:
- Usar GitHub CLI: `gh auth login`
- Usar GitHub Desktop
- Configurar un Personal Access Token

## Paso 2: Conectar con Netlify

### Opción A: Desde la interfaz web de Netlify (Recomendado)

1. Ve a [https://app.netlify.com](https://app.netlify.com)
2. Inicia sesión o crea una cuenta
3. Click en **"Add new site"** → **"Import an existing project"**
4. Selecciona **GitHub**
5. Busca y selecciona el repositorio: `patohed/marketing-web-course1`
6. Netlify detectará automáticamente la configuración de Astro
7. Verifica que la configuración sea:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
8. Click en **"Deploy site"**

### Opción B: Usando Netlify CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login en Netlify
netlify login

# Inicializar el sitio
netlify init

# Deploy manual (opcional)
netlify deploy --prod
```

## Paso 3: Configuración Automática

El archivo `netlify.toml` ya está configurado con:
- ✅ Comando de build correcto
- ✅ Directorio de publicación
- ✅ Node.js v20
- ✅ Redirects para SPA
- ✅ Headers de seguridad

## Paso 4: Deploy Automático

Una vez conectado, cada push a la rama `main` desplegará automáticamente:

```bash
# Hacer cambios
git add .
git commit -m "Actualización del contenido"
git push origin main

# Netlify desplegará automáticamente en 1-2 minutos
```

## 🌐 Tu sitio estará en:

```
https://[nombre-generado].netlify.app
```

Puedes cambiar el dominio desde la configuración de Netlify.

## 🔧 Solución de Problemas

### Error de Build en Netlify

Si el build falla, verifica:
1. Que `netlify.toml` esté en la raíz del proyecto
2. La versión de Node.js (debe ser 18+)
3. Los logs de build en el dashboard de Netlify

### Actualizar el sitio

```bash
git add .
git commit -m "Actualización"
git push origin main
```

---

**¡Listo!** Tu curso estará online en minutos. 🎉
