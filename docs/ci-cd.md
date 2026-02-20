# CI/CD minimo (GitHub Actions) - Guia operativa

Este baseline aplica a este repo con:

- `server/` (Node + Express)
- `client/` (React + Vite)

Objetivo: bloquear merges a `main` cuando fallen checks de calidad minimos.

## 1) Workflow instalado

Archivo: `.github/workflows/ci.yml`

Jobs:

- `Server (install, test, build)`
- `Client (install, test optional, build)`

Estado actual del contrato de scripts:

- `server/package.json`: tiene `test`; falta `lint`.
- `client/package.json`: tiene `build`; falta `lint` y `test` (test es opcional por ahora).

Por eso, en esta version los pasos de lint/test frontend estan como `--if-present`.

## 2) Quality gates minimos recomendados

Requeridos para merge:

- `CI / Server (install, test, build)`
- `CI / Client (install, test optional, build)`

Cuando agregues scripts de lint en ambos paquetes, separa jobs o pasos para poder exigir checks de lint como requeridos.

## 3) Branch protection checklist (GitHub)

Ir a `Settings -> Branches -> Add rule` para `main` y activar:

- Require a pull request before merging
- Required approvals: 1
- Require status checks to pass before merging
- Require conversation resolution before merging
- Do not allow bypassing the above settings
- Allow force pushes: OFF
- Allow deletions: OFF

## 4) Verificacion local

Instalar dependencias:

```bash
npm ci --prefix server
npm ci --prefix client
```

Checks actuales:

```bash
npm --prefix server run test
npm --prefix client run build
```

Checks a habilitar como siguiente paso:

```bash
npm --prefix server run lint
npm --prefix client run lint
```

## 5) Riesgos y extensiones (v1 -> v2)

Riesgos actuales:

- Sin `package-lock.json` en `server/` y `client/`, `npm ci` fallara en CI.
- Sin script `lint` en ambos paquetes, no hay gate estricto de estilo/calidad estatica.

Extensiones recomendadas:

1. Agregar lockfiles (`npm install` una vez por paquete y commitear `package-lock.json`).
2. Definir `lint` en `server/package.json` y `client/package.json`.
3. Agregar `format:check` y volverlo requerido.
4. Separar workflow de deploy para staging/prod.
