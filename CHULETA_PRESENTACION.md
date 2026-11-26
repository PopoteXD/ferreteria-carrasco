# Chuleta de presentación — Ferretería Carrasco

Todo lo que necesitas para llegar y presentar. Fecha: 27 de noviembre de 2026.

---

## 1. Cuentas de prueba

| Correo | Rol | Clave |
|---|---|---|
| `luis.ferreteria373@gmail.com` | Administrador | La `ADMIN_CLAVE` del `.env` de la EC2 |
| `prueba.permisos.403@gmail.com` | Cliente | `Prueba1234` |
| `prueba.v1.entrega@gmail.com` | Vendedor | `Prueba1234` |

Ver la clave del administrador en la EC2:

```bash
cd ~/Ferreteria-Carrasco && grep ADMIN_CLAVE .env
```

No la muestres en pantalla ni en capturas.

---

## 2. Encender AWS (hacer 30 minutos antes)

1. **AWS Academy → Start Lab** y esperar el indicador verde.
2. **EC2 → Instances**: si la instancia está `Stopped`, seleccionarla y **Instance state → Start instance**.
3. Esperar 3 a 5 minutos.
4. Comprobar desde la terminal de la EC2:

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost/
curl -s -o /dev/null -w "%{http_code}\n" http://localhost/api/v1/productos
```

Deben responder `200` y `200`.

Si algo está caído:

```bash
cd ~/Ferreteria-Carrasco
docker compose ps
docker compose up -d
docker compose logs --tail=20 frontend
```

**No pulsar Reset**: borra todos los recursos del laboratorio.

---

## 3. Desplegar el aviso de inicio de sesión (opcional)

El commit `6233332` está en GitHub pero no en el servidor. Para que aparezca el aviso:

```bash
cd ~/Ferreteria-Carrasco
git pull
docker compose build --no-cache frontend
docker compose up -d --force-recreate --no-deps frontend
```

---

## 4. Comprobar el sitio desde tu PC

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://ferreteriacarrasco.duckdns.org/
curl -s -o /dev/null -w "%{http_code}\n" http://ferreteriacarrasco.duckdns.org/api/v1/productos
```

Abrir en el navegador: `http://ferreteriacarrasco.duckdns.org`

Si el navegador fuerza HTTPS, escribir `http://` completo o usar Chrome. El puerto 443 está cerrado.

---

## 5. Tests en vivo

Frontend, 24 pruebas de Jasmine y Karma:

```bash
cd C:/Users/carra/Downloads/Ferreteria-Carrasco---REACT-main
npm test
```

Backend, 11 pruebas de ms-usuarios:

```bash
cd C:/Users/carra/Downloads/Ferreteria-Carrasco---REACT-main/microservicios/ms-usuarios
JAVA_HOME='C:\Program Files\Eclipse Adoptium\jdk-25.0.5.8-hotspot' 'C:/Users/carra/tools/apache-maven-3.9.16/bin/mvn.cmd' clean test
```

Total del backend: 36 pruebas (10 productos, 11 usuarios, 6 pedidos, 5 contacto, 4 pagos).

---

## 6. Postman en vivo

Importar: `postman/Ferreteria-Carrasco-Microservicios.postman_collection.json`

Variables de la colección: `adminCorreo` y `adminClave`.

| Petición | Esperado |
|---|---|
| `GET /api/v1/usuarios` sin token | 401 |
| `POST /api/v1/auth/login` con la cuenta admin | 200 con token |
| `GET /api/v1/usuarios` con token ADMIN | 200 |
| Login con `prueba.permisos.403@gmail.com` | 200 con token Cliente |
| `GET /api/v1/usuarios` con token Cliente | 403 |
| `GET /api/v1/productos` | 200 con JSON |
| `GET /api/v1/productos/NOEXISTE` | 404 |

El script del login guarda el token solo en la variable `token`.

Si Postman falla, mismas pruebas por consola:

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://ferreteriacarrasco.duckdns.org/api/v1/usuarios
curl -s -o /dev/null -w "%{http_code}\n" http://ferreteriacarrasco.duckdns.org/api/v1/productos
curl -s -o /dev/null -w "%{http_code}\n" http://ferreteriacarrasco.duckdns.org/api/v1/productos/NOEXISTE
```

---

## 7. Swagger

- `http://ferreteriacarrasco.duckdns.org:8081/swagger-ui/index.html`
- `http://ferreteriacarrasco.duckdns.org:8082/swagger-ui/index.html`

Swagger no pasa por el puerto 80; se abre directo en cada puerto.

---

## 8. Orden de la demo (15 minutos)

| Minuto | Qué mostrar |
|---|---|
| 0–2 | React 19 + 5 microservicios Spring Boot + MySQL en EC2 con Docker |
| 2–4 | Portada, catálogo, filtro por categoría, detalle de producto |
| 4–6 | Carrito, cantidades, total y confirmación del pedido |
| 6–8 | Registro con validaciones e inicio de sesión con JWT |
| 8–10 | Con Cliente, `/admin` queda bloqueado |
| 10–12 | Panel Admin: CRUD de productos, usuarios y estado de un pedido |
| 12–13 | Rol Vendedor: solo productos y pedidos |
| 13–14 | Postman y Swagger |
| 14–15 | Repositorios, pruebas y cierre |

Cerrar sesión entre cuentas: el token anterior sigue activo hasta que expire.

---

## 9. AWS para explicar

- **EC2** con Amazon Linux 2023 y Docker; 7 contenedores: MySQL, 5 microservicios y nginx.
- **Security Group**: 80 abierto a todos, 8081 a 8085 para Swagger, SSH solo desde la IP propia y el rango de Instance Connect, 3306 cerrado.
- **Elastic IP** para que la IP pública no cambie y **DuckDNS** para el dominio.
- **nginx** publica el frontend y enruta `/api/*` y `/api/v1/*`; el navegador solo necesita el puerto 80.
- **Secretos** en `.env`, fuera del repositorio: `JWT_SECRET`, `DB_PASSWORD`, `DB_ROOT_PASSWORD` y `ADMIN_CLAVE`.

---

## 10. Preguntas probables

- **¿Cómo se protege la API?** JWT HS256 validado en los cinco servicios con el mismo secreto; roles ADMIN, VENDEDOR, CLIENTE y SERVICIO; claves con BCrypt.
- **¿Por qué microservicios?** Separación por dominio y despliegue independiente; comparten MySQL y el secreto JWT.
- **¿Cómo se comunican?** ms-pedidos pide un token interno con rol SERVICIO para descontar stock en ms-productos.
- **¿Si expira el token?** El frontend llama a `/api/v1/auth/refresh`; si falla, cierra sesión y va al login.
- **¿Por qué `/api/v1`?** Versionado, manteniendo el alias `/api` para no romper clientes anteriores.
- **¿Dónde están los secretos?** En `.env` del servidor, excluido por `.gitignore`; el repo solo tiene `.env.example`.

---

## 11. Entregables

| Archivo | Ruta |
|---|---|
| `Ferreteria-Carrasco-Front.zip` | `C:\Users\carra\Downloads\entrega\` |
| `Ferreteria-Carrasco-Back.zip` | `C:\Users\carra\Downloads\entrega\` |
| `ERS_Ferreteria_Carrasco.docx` | `C:\Users\carra\Downloads\entrega\Ferreteria-Carrasco-Back\` |

Repositorios:

- `https://github.com/PopoteXD/Ferreteria-Carrasco-Front`
- `https://github.com/PopoteXD/Ferreteria-Carrasco-Back`

---

## 12. Plan B

- **Laboratorio apagado**: Start Lab y Start Instance; mientras tanto, mostrar el código y los documentos.
- **Sitio sin responder**: `docker compose ps` y `docker compose logs --tail=20 frontend`.
- **Celular falla**: Chrome o `http://34.194.173.232`.
- **Postman falla**: usar los `curl` del punto 6 o las capturas de `documentos/capturas/`.
- **No pulsar Reset**.
