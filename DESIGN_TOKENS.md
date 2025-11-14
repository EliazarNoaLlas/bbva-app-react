# BBVA Design Tokens - Guía de Uso

Este documento describe cómo usar los Design Tokens de BBVA configurados en Tailwind CSS 4.

## 🎨 Colores

### Colores Primarios - BBVA Blue

```jsx
// Uso en clases de Tailwind
<div className="bg-bbva-blue-500 text-white">
<div className="bg-bbva-blue-700">
<div className="text-bbva-blue-600">
```

**Escala completa:**
- `bbva-blue-50` a `bbva-blue-900`
- `bbva-blue-500` = #0033A0 (accent)
- `bbva-blue-600` = #1552A0 (light)
- `bbva-blue-700` = #072146 (main)
- `bbva-blue-800` = #001C3D (dark)

### Colores Semánticos

```jsx
// Success
<div className="bg-success-500 text-white">
<div className="text-success-600">

// Warning
<div className="bg-warning-500 text-white">

// Error
<div className="bg-error-500 text-white">

// Info
<div className="bg-info-500 text-white">
```

### Colores de Fondo

```jsx
<div className="bg-bbva-bg-primary">      // #FFFFFF
<div className="bg-bbva-bg-secondary">    // #F4F4F4
<div className="bg-bbva-bg-tertiary">      // #F8F8F8
```

### Colores de Texto

```jsx
<p className="text-bbva-text-primary">      // #072146
<p className="text-bbva-text-secondary">     // #666666
<p className="text-bbva-text-tertiary">     // #999999
<p className="text-bbva-text-link">         // #0033A0
```

### Colores de Borde

```jsx
<div className="border border-bbva-border-default">
<div className="border border-bbva-border-focus">
<div className="border border-bbva-border-error">
```

## 📝 Tipografía

### Fuentes

La fuente principal es **Benton Sans** (fuente corporativa de BBVA). Si no está disponible, se usa el fallback del sistema.

```jsx
// Fuente primaria (Benton Sans)
<div className="font-primary">

// Fuente secundaria (system-ui)
<div className="font-secondary">
```

### Tamaños de Fuente

```jsx
<p className="text-xs">      // 12px
<p className="text-sm">      // 14px
<p className="text-base">    // 16px
<p className="text-lg">      // 18px
<p className="text-xl">      // 20px
<p className="text-2xl">     // 24px
<p className="text-3xl">     // 28px
<p className="text-4xl">     // 32px
<p className="text-5xl">     // 40px
<p className="text-6xl">     // 48px
```

### Pesos de Fuente

```jsx
<p className="font-light">      // 300
<p className="font-normal">     // 400
<p className="font-medium">     // 500
<p className="font-semibold">   // 600
<p className="font-bold">       // 700
```

### Altura de Línea

```jsx
<p className="leading-tight">     // 1.2
<p className="leading-normal">    // 1.5
<p className="leading-relaxed">   // 1.75
<p className="leading-loose">     // 2
```

### Espaciado de Letras

```jsx
<p className="tracking-tighter">  // -0.05em
<p className="tracking-tight">    // -0.025em
<p className="tracking-normal">   // 0
<p className="tracking-wide">     // 0.025em
<p className="tracking-wider">    // 0.05em
```

## 📏 Espaciado

Sistema basado en múltiplos de 4px:

```jsx
<div className="p-1">   // 4px
<div className="p-2">   // 8px
<div className="p-3">   // 12px
<div className="p-4">   // 16px
<div className="p-5">   // 20px
<div className="p-6">   // 24px
<div className="p-8">   // 32px
<div className="p-12">  // 48px
<div className="p-16">  // 64px
<div className="p-24">  // 96px
```

## 🔲 Border Radius

```jsx
<div className="rounded-none">   // 0px
<div className="rounded-sm">    // 4px
<div className="rounded-base">  // 8px (BBVA standard)
<div className="rounded-md">   // 12px
<div className="rounded-lg">   // 16px
<div className="rounded-xl">   // 20px
<div className="rounded-2xl">  // 24px
<div className="rounded-full"> // 9999px
<div className="rounded-bbva"> // 8px (alias)
```

## 🌑 Sombras

```jsx
<div className="shadow-sm">      // Sombra pequeña
<div className="shadow-base">    // Sombra base
<div className="shadow-md">      // Sombra media
<div className="shadow-lg">      // Sombra grande
<div className="shadow-xl">      // Sombra extra grande
<div className="shadow-2xl">     // Sombra 2x
<div className="shadow-card">    // Sombra para cards
<div className="shadow-button">  // Sombra para botones
```

### Elevaciones

```jsx
<div className="shadow-elevation-1">  // Nivel 1
<div className="shadow-elevation-2">  // Nivel 2
<div className="shadow-elevation-3">  // Nivel 3
<div className="shadow-elevation-4">  // Nivel 4
<div className="shadow-elevation-5">  // Nivel 5
```

## ⚡ Transiciones

### Duraciones

```jsx
<div className="transition-all duration-fast">    // 150ms
<div className="transition-all duration-base">    // 200ms
<div className="transition-all duration-medium">  // 300ms
<div className="transition-all duration-slow">    // 400ms
<div className="transition-all duration-slower">  // 500ms
```

### Curvas de Animación

```jsx
<div className="transition-all ease-linear">      // linear
<div className="transition-all ease-in">          // ease-in
<div className="transition-all ease-out">         // ease-out
<div className="transition-all ease-in-out">       // ease-in-out
<div className="transition-all ease-bbva">        // BBVA curve
```

## 🎯 Z-Index

```jsx
<div className="z-base">              // 0
<div className="z-dropdown">         // 1000
<div className="z-sticky">            // 1100
<div className="z-fixed">             // 1200
<div className="z-modal-backdrop">    // 1300
<div className="z-modal">             // 1400
<div className="z-popover">            // 1500
<div className="z-tooltip">            // 1600
```

## 🧩 Componentes Predefinidos

### Botones

```jsx
// Botón primario
<button className="btn-primary">Click me</button>

// Botón secundario
<button className="btn-secondary">Click me</button>

// Botón ghost
<button className="btn-ghost">Click me</button>
```

### Cards

```jsx
<div className="card">
  <h3>Título</h3>
  <p>Contenido</p>
</div>
```

### Badges

```jsx
<span className="badge bg-success-100 text-success-700">
  Success
</span>
```

## 📱 Breakpoints

```jsx
// Mobile first
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>
```

Breakpoints disponibles:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🔗 Enlaces Útiles

- [Tailwind CSS 4 Documentation](https://tailwindcss.com/docs)
- [BBVA Design System](https://www.bbva.pe)

## 📝 Notas Importantes

1. **Fuente Benton Sans**: Es una fuente comercial de BBVA. Si no está disponible en el sistema, se usará el fallback del sistema operativo.

2. **Colores con guiones**: Algunos colores usan guiones en sus nombres (ej: `bbva-button-primary-bg`). Esto es necesario para mantener la compatibilidad con Tailwind CSS.

3. **Clases personalizadas**: Los componentes como `.btn-primary`, `.card`, y `.badge` están predefinidos en `src/index.css` y pueden ser extendidos según sea necesario.

