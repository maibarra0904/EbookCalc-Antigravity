export const chapters = [
  {
    id: "intro-limits",
    title: "1. Introducción a los Límites",
    description: "El concepto fundamental del cálculo.",
    content: `
# Introducción a los Límites

El concepto de límite es la piedra angular del cálculo. Nos permite estudiar el comportamiento de una función cuando su variable independiente se acerca a un valor específico, incluso si la función no está definida en ese punto.

## Definición Intuitiva

Decimos que el límite de $f(x)$ cuando $x$ tiende a $c$ es $L$, y escribimos:

$$ \\lim_{x \\to c} f(x) = L $$

si podemos hacer que los valores de $f(x)$ estén arbitrariamente cerca de $L$ tomando valores de $x$ suficientemente cerca de $c$, pero no iguales a $c$.

## Ejemplo

Considera la función $f(x) = \\frac{x^2 - 1}{x - 1}$. Esta función no está definida en $x = 1$ porque tendríamos una división por cero. Sin embargo, podemos ver qué pasa cuando nos acercamos a 1.

| x | f(x) |
|---|---|
| 0.9 | 1.9 |
| 0.99 | 1.99 |
| 1.01 | 2.01 |
| 1.1 | 2.1 |

Claramente, cuando $x$ se acerca a 1, $f(x)$ se acerca a 2. Por lo tanto:

$$ \\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1} = 2 $$
    `
  },
  {
    id: "derivative-concept",
    title: "2. La Derivada",
    description: "La tasa de cambio instantánea.",
    content: `
# La Derivada

La derivada mide la rapidez con la que cambia el valor de una función matemática según cambie el valor de su variable independiente.

## Definición Formal

La derivada de una función $f$ en un número $a$, denotada por $f'(a)$, es:

$$ f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h} $$

si este límite existe.

## Interpretación Geométrica

Geométricamente, la derivada $f'(a)$ es la pendiente de la recta tangente a la curva $y = f(x)$ en el punto $(a, f(a))$.

Si $f'(a) > 0$, la función es creciente en ese punto.
Si $f'(a) < 0$, la función es decreciente en ese punto.
    `
  },
  {
    id: "differentiation-rules",
    title: "3. Reglas de Derivación",
    description: "Atajos para calcular derivadas.",
    content: `
# Reglas de Derivación

Calcular derivadas usando la definición del límite puede ser tedioso. Afortunadamente, existen reglas que simplifican el proceso.

## Regla de la Potencia

Si $f(x) = x^n$, donde $n$ es un número real, entonces:

$$ \\frac{d}{dx}(x^n) = nx^{n-1} $$

## Regla del Producto

Si $f$ y $g$ son funciones diferenciables, entonces:

$$ \\frac{d}{dx}[f(x)g(x)] = f(x)g'(x) + g(x)f'(x) $$

## Regla de la Cadena

Si $g$ es diferenciable en $x$ y $f$ es diferenciable en $g(x)$, entonces la función compuesta $F = f \\circ g$ definida por $F(x) = f(g(x))$ es diferenciable en $x$ y $F'$ está dada por:

$$ F'(x) = f'(g(x))g'(x) $$
    `
  },
  {
    id: "applications",
    title: "4. Aplicaciones",
    description: "Usando la derivada en el mundo real.",
    content: `
# Aplicaciones de la Derivada

Las derivadas tienen innumerables aplicaciones en física, ingeniería, economía y biología.

## Optimización

Uno de los usos más comunes es encontrar valores máximos y mínimos de una función. Esto es crucial para optimizar costos, áreas, volúmenes, etc.

Para encontrar los extremos locales de una función $f$:
1. Encuentra los puntos críticos donde $f'(x) = 0$ o $f'(x)$ no existe.
2. Usa el criterio de la primera o segunda derivada para clasificar estos puntos.

## Movimiento

Si $s(t)$ es la función de posición de un objeto en el tiempo $t$:
- La velocidad es la derivada de la posición: $v(t) = s'(t)$.
- La aceleración es la derivada de la velocidad: $a(t) = v'(t) = s''(t)$.
    `
  }
];
