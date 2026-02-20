## Objetivo
<!-- Que se busca lograr con este PR (1-3 lineas claras y concretas) -->

## Alcance
- [ ] Server
- [ ] Client
- [ ] DB / Migraciones
- [ ] Docs
- [ ] Infra / CI

## Cambios principales
-
-
-

## Como probar
1.
2.
3.

## Riesgos y rollback
- Riesgos:
- Plan de rollback (si aplica):

## Checklist de calidad (OBLIGATORIO)

### Server (REQUERIDO si el PR toca server)
- [ ] `npm --prefix server run lint` pasa (si existe script)
- [ ] `npm --prefix server run test` pasa (OBLIGATORIO: el script debe existir)
- [ ] Validaciones de entrada presentes (body/query/params) cuando hay input
- [ ] Contrato de error uniforme se mantiene

### Client (REQUERIDO si el PR toca client)
- [ ] `npm --prefix client run lint` pasa (si existe script)
- [ ] `npm --prefix client run build` pasa
- [ ] `npm --prefix client run test` pasa o no existe script (opcional)

### Base de datos (si aplica)
- [ ] Migracion incluida
- [ ] Rollback probado
- [ ] No se modifican migraciones ya aplicadas en entornos compartidos

### Seguridad y disciplina
- [ ] No se introducen secretos en el repo
- [ ] No se exponen datos sensibles en logs o respuestas
- [ ] Dependencias nuevas justificadas (si aplica)
- [ ] Si hay cambios de API: contrato/ejemplos actualizados

## Evidencia
<!-- Logs, capturas u outputs relevantes -->
