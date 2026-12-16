# Generar e instalar TuCuarto en Android

Este proyecto ya incluye la configuración de Capacitor para Android y el flujo de GitHub Actions que genera el APK.

## 1. Subir el proyecto a GitHub

1. Entra en https://github.com/new y crea un repositorio llamado `tucuarto`.
2. En la página del repositorio, elige **Add file → Upload files**.
3. Descomprime este ZIP en tu PC y arrastra al repositorio **el contenido de la carpeta `tucuarto`** (incluida la carpeta oculta `.github`). No subas `node_modules`.
4. Pulsa **Commit changes** para guardar los archivos en la rama `main`.

## 2. Esperar a que GitHub genere el APK

1. Abre la pestaña **Actions** del repositorio.
2. Entra en la ejecución llamada **Build APK** y espera a que termine con un tilde verde. La primera compilación puede tardar varios minutos.
3. Para descargarlo desde **Actions**, abre esa ejecución y busca **Artifacts → TuCuarto-apk**.
4. También se publica una versión en **Releases** con el archivo `app-debug.apk`.

Si la compilación falla, abre la ejecución de **Build APK**, entra al paso rojo y copia el mensaje de error para revisarlo.

## 3. Instalarlo en Android

1. Descarga `app-debug.apk` en el celular.
2. Abre el archivo descargado y, si Android lo solicita, permite a tu navegador instalar aplicaciones desconocidas.
3. Pulsa **Instalar**.

> El APK generado por este flujo es una compilación de depuración (`debug`), adecuada para probar e instalar manualmente. No es todavía una publicación firmada para Google Play.
