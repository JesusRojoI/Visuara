# Visuara

Sitio de marketing digital construido con Next.js. La réplica conserva el catálogo, carrito y checkout, con el diseño e identidad de Visuara.

## Desarrollo

```bash
npm ci
npm run dev
```

Abre [http://localhost:4028](http://localhost:4028).

## Configuración

Completa `.env` con las credenciales privadas de Octano (`OCTANO_EMAIL` y `OCTANO_PASSWORD`). El endpoint de pago predeterminado es `https://pagos.octanopayments.com/api/v1`; se puede cambiar mediante `OCTANO_BASE_URL`.

Para habilitar correos del formulario y confirmaciones de compra, configura una clave propia de Resend en `RESEND_API_KEY` y un remitente autorizado en `EMAIL_FROM`. No reutilices claves de otra empresa.

## Comprobaciones

```bash
npm run lint
npm run build
npm run start
```

La aplicación de desarrollo y producción escucha en el puerto `4028`.
