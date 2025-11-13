# Configuración de Variables de Entorno en Netlify

## Problema
Si ves el error: `Missing Supabase environment variables`, significa que las variables de entorno no están configuradas en Netlify.

## Solución

### Paso 1: Obtener las credenciales de Supabase

1. Ve a tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard)
2. Ve a **Settings** → **API**
3. Copia los siguientes valores:
   - **Project URL** → será tu `VITE_SUPABASE_URL`
   - **anon/public key** → será tu `VITE_SUPABASE_ANON_KEY`

### Paso 2: Configurar variables en Netlify

1. Ve a tu sitio en [Netlify Dashboard](https://app.netlify.com)
2. Ve a **Site settings** → **Environment variables**
3. Haz clic en **Add a variable**
4. Agrega las siguientes variables:

   **Variable 1:**
   - Key: `VITE_SUPABASE_URL`
   - Value: (tu Project URL de Supabase)
   - Scope: All scopes (o el scope que necesites)

   **Variable 2:**
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: (tu anon/public key de Supabase)
   - Scope: All scopes (o el scope que necesites)

### Paso 3: Redesplegar

Después de agregar las variables:
1. Ve a **Deploys**
2. Haz clic en **Trigger deploy** → **Clear cache and deploy site**
3. O haz un nuevo commit y push a tu repositorio

### Verificación

Después del despliegue, verifica que:
- El sitio carga correctamente
- No aparece el error de variables de entorno
- Puedes ver y gestionar los materiales

## Nota de Seguridad

⚠️ **Importante:** 
- La clave `anon/public` es segura para usar en el frontend
- Nunca expongas tu `service_role key` en el frontend
- Las variables de entorno en Netlify están encriptadas

