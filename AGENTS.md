# AGENTS.md — Protocolo Operativo y Arquitectura de Código (portfolio-next.js / nival.is-a.dev)

Este documento establece las reglas operativas, de arquitectura y de gestión de código que **todo asistente o agente de IA debe cumplir obligatoriamente** al trabajar en este repositorio.

---

## 1. Política Estricta de Control de Versiones (Git & Commits)

1. **Prohibición Total de Git Commit / Push Autónomo:**
   * **NUNCA** ejecutar `git commit` ni `git push` de manera autónoma, desatendida o automática.
   * **Solo** se hace `git commit` o `git push` cuando el usuario lo autoriza explícitamente. Si no hay autorización, los cambios quedan sin commitear y se le avisa.
   * La autorización para commitear no incluye el push: el push requiere su propia autorización explícita.

2. **Commits solo tras Implementaciones Significativas y Probadas:**
   * No realizar commits por cambios triviales, parciales o en progreso.
   * Un commit solo se propone una vez que una característica, fix o cambio estructural esté **completamente implementado, validado y funcionando** sin advertencias ni errores.

3. **Formato Conventional Commits:**
   * Los mensajes de commit deben seguir la convención estándar en minúsculas y en español o inglés técnico:
     * `feat(alcance): descripción clara`
     * `fix(alcance): corrección del error`
     * `docs(alcance): documentación o guías`
     * `refactor(alcance): refactorización sin cambios funcionales`
     * `perf(alcance): optimización de rendimiento`

4. **Archivos Protegidos y Secretos:**
   * Archivos `.env*`, credenciales o carpetas temporales deben permanecer estrictamente fuera del control de versiones (respetando [`.gitignore`](file:///.gitignore)).

---

## 2. Directrices de Frontend, Rendimiento y UI

1. **Cero Emojis en Componentes e Interfaz:**
   * Está **estrictamente prohibido el uso de emojis** en textos de interfaz, botones, tarjetas, encabezados, badges o modales de la web.
   * Todos los elementos visuales e iconográficos deben utilizar exclusivamente librerías de iconos estructurados ([`lucide-react`](file:///package.json) o [`react-icons`](file:///package.json)).

2. **Rendimiento 100/100 Lighthouse & Zero Reflow:**
   * Todo cambio debe preservar las métricas de rendimiento 100/100 en Google Lighthouse (Performance, Accessibility, Best Practices, SEO).
   * Prohibido introducir Cumulative Layout Shift (CLS), reflows forzados o re-renders innecesarios.
   * Utilizar siempre componentes optimizados (`next/image`, `next/link`) con atributos de dimensión adecuados (`sizes`, `priority` cuando corresponda).

3. **Soporte Bilingüe Obligatorio (i18n ES / EN):**
   * Todo contenido visible (textos, títulos, descripciones, tags, botones, labels de accesibilidad) debe definir su equivalente en español e inglés utilizando el tipo `LocalizedText` (`{ es: string; en: string }`).

4. **Stack Tecnológico:**
   * Next.js 16 (App Router con Turbopack) + React 19 + Tailwind CSS + Framer Motion + componentes accesibles tipo `shadcn/ui`.

---

## 3. Protocolo de Verificación Obligatorio

Antes de dar por finalizada cualquier modificación en el código o responder al usuario, el agente debe ejecutar y verificar:

1. **Chequeo de Tipos Estricto:**
   ```bash
   npx tsc --noEmit
   ```
   *Cero errores de TypeScript permitidos.*

2. **Compilación de Producción:**
   ```bash
   npm run build
   ```
   *Verificar que la compilación (Turbopack) genere todas las páginas estáticas (SSG/SSR) con código de salida 0.*

3. **Chequeo de Linter:**
   ```bash
   npm run lint
   ```
   *Cero errores de linter permitidos. Se corre al finalizar cada implementación, antes de reportar o proponer un commit.*

4. **Actualización del README:**
   * Después de cada implementación, revisar si [`README.md`](file:///README.md) sigue siendo correcto y actualizarlo si es necesario.
   * Actualizarlo cuando el cambio afecte secciones o páginas, funcionalidades, tecnologías o dependencias, scripts, variables de entorno, estructura del proyecto, forma de editar contenido, tests o despliegue.
   * Si el cambio no afecta nada de lo anterior, no hace falta tocarlo.

---

## 4. Desarrollo Modular por Partes

El proyecto es grande y crece con cada iteración; el trabajo monolítico (specs gigantes, archivos que lo abarcan todo) es la principal causa de timeouts, cambios parciales difíciles de revisar y cruces entre agentes. Por eso el desarrollo se divide en partes.

1. **Tareas en tranches acotadas:**
   * Dividir cualquier tarea de más de ~1 archivo o ~15 min de esfuerzo en tranches secuenciales con scope explícito ("solo estos archivos, solo estos ítems").
   * Cada tranche debe terminar con los gates (sección 3) en verde y un reporte antes de lanzar la siguiente.
   * Es preferible avanzar en partes pequeñas verificadas que en una sola entrega grande sin reporte.

2. **Paralelismo solo sin cruces:**
   * Trabajos en paralelo (p. ej. refactors independientes) **solo** si sus conjuntos de archivos son disjuntos.
   * Antes de lanzar un agente en paralelo con otro, verificar con `grep`/`git status` que ningún archivo compartido, dependencia ni gate (`npm run build`) se vea afectado por ambos.
   * Si hay duda sobre el cruce → secuencial, nunca paralelo.

3. **Archivos grandes → dividirlos:**
   * Ningún archivo de configuración o contenido debe crecer de forma indefinida. Cuando un archivo supere su tamaño razonable (p. ej. `lib/site.ts` con todo el contenido del sitio), **extraerlo en submódulos** por dominio (secciones, testimonios, proyectos, etc.).
   * Mantener la superficie pública estable: re-exportar desde el módulo original para no romper consumidores.
   * Aplicar el mismo criterio a componentes: si un componente supera ~300 líneas, considerar extraer subcomponentes o helpers.

4. **Un solo writer por archivo:**
   * Nunca dos agentes escriben el mismo archivo simultáneamente. El paralelismo divide archivos, no los replica.
