# Curso: Cómo una Página Web Influye en el Marketing

Una aplicación web interactiva construida con **Astro**, **React**, **Tailwind CSS** y componentes estilo **shadcn/ui** que presenta un curso educativo sobre el impacto de las páginas web en el marketing digital.

## 🚀 Características

- **6 módulos educativos completos** sobre marketing digital y páginas web
- **Navegación interactiva** entre módulos con progreso visual
- **Diseño responsive** que se adapta a todos los dispositivos
- **Componentes reutilizables** con Tailwind CSS
- **Animaciones suaves** para mejor experiencia de usuario
- **Contenido estructurado** con ejemplos prácticos, estadísticas y comparaciones

## 📚 Módulos del Curso

1. **¿Qué es una Página Web en el Contexto del Marketing?**
2. **Credibilidad y Profesionalismo**
3. **SEO y Visibilidad Orgánica**
4. **Conversión: De Visitante a Cliente**
5. **Recopilación de Datos e Inteligencia**
6. **Email Marketing y Construcción de Audiencia**

## 🛠️ Tecnologías

- **[Astro](https://astro.build/)** - Framework web moderno y rápido
- **[React](https://react.dev/)** - Para componentes interactivos
- **[Tailwind CSS](https://tailwindcss.com/)** - Estilos utility-first
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes UI reutilizables
- **[Lucide React](https://lucide.dev/)** - Iconos modernos
- **TypeScript** - Tipado estático

## 🧞 Comandos

| Comando | Acción |
| :------------------------ | :----------------------------------------------- |
| `npm run dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run build` | Construye el sitio para producción en `./dist/` |
| `npm run preview` | Previsualiza el build localmente |

## 📁 Estructura del Proyecto

```text
src/
├── components/
│   ├── ui/                      # Componentes base (Button, Card, Progress)
│   ├── CoursePlayer.tsx         # Componente principal del curso
│   ├── ModuleComponents.tsx     # Componentes de contenido educativo
│   ├── Modules.tsx              # Módulos 1-3
│   └── MoreModules.tsx          # Módulos 4-6
├── lib/
│   └── utils.ts                 # Utilidades (cn para clases)
├── pages/
│   └── index.astro              # Página principal
└── styles/
    └── global.css               # Estilos globales y Tailwind
```

## 🚀 Inicio Rápido

```bash
# El proyecto ya está configurado, solo ejecuta:
npm run dev
```

Abre tu navegador en `http://localhost:4321/`

## 📱 Responsive Design

El diseño se adapta automáticamente a:
- 📱 **Móvil**: Diseño de columna única
- 📱 **Tablet**: Grids de 2 columnas
- 💻 **Desktop**: Grids completos y diseño optimizado

## 🎨 Personalización

Edita los módulos en:
- `src/components/Modules.tsx` - Módulos 1, 2, 3
- `src/components/MoreModules.tsx` - Módulos 4, 5, 6

Los estilos globales están en:
- `src/styles/global.css`

---

**Hecho con 💜 usando Astro, React y Tailwind CSS**
