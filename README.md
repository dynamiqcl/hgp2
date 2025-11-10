# Hestion — Growth Partners
## Landing Page Corporativa

Landing page moderna, dinámica y 100% responsive para Hestion — Growth Partners, enfocada en conversión y educación del usuario.

---

## 📋 Características Principales

### ✅ Identidad de Marca
- **Paleta de colores exacta** respetada en todo el diseño:
  - Azul oscuro: `#223549` (color principal)
  - Verde oliva claro: `#92A47A` (acentos)
  - Verde oliva oscuro: `#807D50` (fondos y bordes)
  - Beige suave: `#E0DECF` (fondos cálidos)
  - Celeste: `#7897AB` (ilustraciones)

- **Tipografías**:
  - Títulos: Mulish Black (Google Fonts)
  - Subtítulos destacados: Ubuntu Medium Italic
  - Párrafos: Mulish Regular

### 🎨 Secciones Implementadas

1. **Header Sticky**: Navegación con logo, menú y CTAs siempre visibles
2. **Hero**: Título impactante con claim y llamados a la acción
3. **Propósito & Valores**: 5 pilares con iconos y explicaciones
4. **Servicios**: 6 servicios principales con tarjetas interactivas
5. **Planes Pymes**: 3 planes de suscripción comparables
6. **Sociedades Médicas**: Sección destacada para profesionales de la salud
7. **Mentorías**: 4 pilares para emprendedores
8. **Comunidad**: Membresías (ASECH, EtM, Certificación B)
9. **Testimonios**: Slider automático con controles
10. **Herramientas**: App Hestion, Rindegastos IA, Firma Digital
11. **FAQ**: Acordeón con 5 preguntas frecuentes
12. **Contacto**: Información + formulario con validación
13. **Footer**: Enlaces, redes sociales y avisos legales

### 🚀 Funcionalidades JavaScript

- ✅ Header sticky con scroll detection
- ✅ Menú responsive con hamburger menu
- ✅ Smooth scroll en navegación interna
- ✅ Animaciones on-scroll (reveal animations)
- ✅ Slider de testimonios automático con controles
- ✅ Acordeón FAQ interactivo
- ✅ Validación completa de formularios
- ✅ Tracking de eventos para analytics
- ✅ Lazy loading de imágenes
- ✅ Keyboard navigation (accesibilidad)
- ✅ Focus management

### ♿ Accesibilidad (WCAG AA)

- ✅ Estructura semántica HTML5
- ✅ Headings jerárquicos (h1 único, h2-h3 por sección)
- ✅ Atributos ARIA donde corresponde
- ✅ Contraste de colores AA en todos los textos
- ✅ Focus visible en elementos interactivos
- ✅ Navegación por teclado
- ✅ Textos alternativos en imágenes
- ✅ Labels en formularios

### 📱 Responsive Design

- Mobile-first approach
- Breakpoints: 640px, 768px, 1024px, 1280px
- Grid CSS y Flexbox
- Tipografía fluida con `clamp()`
- Imágenes adaptativas

---

## 🗂️ Estructura de Archivos

```
hgp2/
├── index.html          # Estructura HTML completa
├── styles.css          # Estilos con identidad de marca
├── script.js           # JavaScript con todas las interacciones
├── README.md           # Este archivo
└── assets/
    ├── logo.svg                    # Logo principal
    ├── logo-light.svg              # Logo para fondos oscuros
    ├── favicon.svg                 # Favicon
    ├── hero-illustration.svg       # Ilustración hero
    ├── medical-illustration.svg    # Ilustración sociedades médicas
    ├── icons/
    │   ├── financial.svg
    │   ├── accounting.svg
    │   ├── tax.svg
    │   ├── payroll.svg
    │   ├── patrimony.svg
    │   ├── startup.svg
    │   ├── transparency.svg
    │   ├── optimization.svg
    │   ├── security.svg
    │   ├── education.svg
    │   ├── innovation.svg
    │   ├── value-proposition.svg
    │   ├── business-model.svg
    │   ├── planning.svg
    │   ├── education-alt.svg
    │   ├── events.svg
    │   └── blog.svg
    ├── logos/
    │   ├── asech.svg
    │   ├── etm.svg
    │   └── bcorp-progress.svg
    └── tools/
        ├── app-hestion.svg
        ├── rindegastos.svg
        └── firma-digital.svg
```

---

## 🚀 Cómo Usar

### 1. Abrir el proyecto

Simplemente abre `index.html` en tu navegador favorito. No requiere servidor para funcionar.

### 2. Para desarrollo local

Si prefieres usar un servidor local (recomendado para testing):

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server -p 8000

# Con PHP
php -S localhost:8000
```

Luego visita: `http://localhost:8000`

### 3. Personalización

#### Cambiar contenidos:
- Edita directamente el `index.html`
- Los textos están organizados por secciones semánticas

#### Ajustar estilos:
- Edita `styles.css`
- Las variables CSS están en `:root` para fácil modificación
- Respeta la paleta de colores de marca

#### Modificar interacciones:
- Edita `script.js`
- Cada funcionalidad está comentada y organizada por bloques

---

## 🎯 CTAs y Conversión

### Llamados a la acción implementados:

1. **Agenda una reunión** (primario)
   - Header (siempre visible)
   - Hero
   - Formulario de contacto

2. **WhatsApp** (secundario)
   - Header
   - Hero
   - Sección de contacto (+56 9 8937 3761)

3. **CTAs específicos por servicio**:
   - "Solicitar información" en cada servicio
   - "Empezar" en cada plan
   - "Solicitar asesoría" en Sociedades Médicas
   - "Agenda tu mentoría" en Mentorías

### Tracking de eventos:

Todos los CTAs tienen atributo `data-event` para analytics:
- `cta_agenda_header`
- `cta_whatsapp_header`
- `cta_agenda_hero`
- `form_submit`
- `service_financiera`, `service_contable`, etc.
- `plan_start_right`, `plan_growth_step`, `plan_next_horizon`
- Y más...

---

## 📊 SEO y Meta Tags

### Implementado:

- ✅ Title optimizado
- ✅ Meta description
- ✅ Meta keywords
- ✅ Open Graph tags (og:title, og:description, og:image, og:type)
- ✅ Favicon
- ✅ Estructura semántica
- ✅ Headings jerárquicos

### Para completar antes de publicar:

1. **Crear imagen Open Graph** (`og-image.jpg`) de 1200x630px
2. **Configurar Google Analytics**:
   ```html
   <!-- Agregar antes de </head> -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

3. **Agregar Google Tag Manager** (opcional pero recomendado)
4. **Crear sitemap.xml**
5. **Crear robots.txt**

---

## 📋 Checklist Pre-Launch

### Contenidos:
- [ ] Reemplazar textos de ejemplo por contenidos finales
- [ ] Revisar todos los precios (UF)
- [ ] Actualizar enlaces del Blog
- [ ] Verificar enlaces a redes sociales
- [ ] Agregar políticas de privacidad y términos

### Técnico:
- [ ] Crear imagen og-image.jpg
- [ ] Configurar Google Analytics
- [ ] Agregar Facebook Pixel (opcional)
- [ ] Optimizar imágenes (comprimir SVGs si es necesario)
- [ ] Probar formulario con backend real
- [ ] Configurar envío de emails desde formulario
- [ ] Agregar reCAPTCHA al formulario (opcional)

### Testing:
- [ ] Probar en Chrome, Firefox, Safari, Edge
- [ ] Probar en móviles (iOS y Android)
- [ ] Verificar todos los enlaces
- [ ] Probar todas las interacciones
- [ ] Validar accesibilidad con herramientas (WAVE, axe)
- [ ] Probar velocidad (PageSpeed Insights)

---

## 🔧 Posibles Mejoras Futuras

### Funcionalidades adicionales:
- 🔄 Modo oscuro (toggle)
- 🌍 Multiidioma (ES/EN)
- 📊 Dashboard de cliente
- 💬 Chat en vivo
- 📧 Newsletter popup
- 🎥 Videos explicativos
- 📱 App móvil híbrida

### Integraciones:
- Calendly para agendamiento
- HubSpot CRM
- Mailchimp
- WhatsApp Business API
- Zendesk

### Performance:
- Service Worker para PWA
- Precarga de recursos críticos
- Lazy loading avanzado
- WebP images fallback
- CDN para assets

---

## 📞 Información de Contacto

**Hestion — Growth Partners**

- 📍 Av. Presidente Kennedy 7440, Of. 623, Vitacura
- 📱 WhatsApp: +56 9 8937 3761
- 📸 Instagram: [@Hestion.cl](https://instagram.com/hestion.cl)

---

## 📝 Notas del Desarrollador

### Decisiones de diseño:

1. **Mobile-first**: Todo construido pensando primero en móviles
2. **Performance**: Lazy loading y optimización de animaciones
3. **Accesibilidad**: Contraste AA, navegación por teclado, ARIA
4. **Modularidad**: CSS organizado por componentes
5. **Escalabilidad**: Variables CSS para fácil mantenimiento

### Browser support:

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE11 no soportado (usar polyfills si es necesario)

---

## 🎨 Paleta de Colores (Referencia)

```css
--color-primary: #223549;      /* Azul oscuro - Headers, botones primarios */
--color-secondary: #92A47A;    /* Verde oliva claro - Acentos, badges */
--color-accent: #807D50;       /* Verde oliva oscuro - Fondos, bordes */
--color-light: #E0DECF;        /* Beige suave - Fondos cálidos */
--color-tertiary: #7897AB;     /* Celeste - Ilustraciones, enlaces */
```

---

## ⚖️ Licencia

© 2025 Hestion — Growth Partners. Todos los derechos reservados.

---

**Desarrollado con ❤️ para impulsar el crecimiento de empresas chilenas.**

*Innovación + Educación Financiera + Sostenibilidad*
