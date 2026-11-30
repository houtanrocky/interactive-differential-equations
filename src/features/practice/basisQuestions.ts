import type { WrittenQuestion } from './question'

export const basisQuestions: WrittenQuestion[] = [
  {
    id: 'second-basis-real-roots',
    skill: 'Basis from distinct roots',
    prompt: String.raw`Find a real basis for all solutions of $u'' - 16u = 0$ on $[0, \ell]$, where $\ell > 0$. Show that your functions span the solutions and are linearly independent.`,
    hint: String.raw`Try $u = e^{rx}$ to get the characteristic equation. To verify independence, use the values and derivatives of your two functions at $x = 0$.`,
    answer: String.raw`Basis $\{e^{4x}, e^{-4x}\}$. Dimension 2.`,
    steps: [
      String.raw`The characteristic polynomial is $r^{2} - 16 = (r - 4)(r + 4)$, so the roots are 4 and $-4$.`,
      String.raw`Both exponentials solve the equation. At $x = 0$ their Wronskian is $1\cdot (-4) - 4\cdot 1 = -8$, which gives linear independence.`,
      String.raw`Every solution is determined by $u(0)$ and $u'(0)$. The nonzero Wronskian means a unique linear combination of these functions can match any pair of initial values. Therefore the pair spans.`,
    ],
  },
  {
    id: 'second-basis-repeated-root',
    skill: 'Basis from a repeated root',
    prompt: String.raw`Find a basis for the solution space of $u'' - 8u' + 16u = 0$ on $\mathbb{R}$. Explain how you get a second independent solution.`,
    hint: String.raw`The characteristic polynomial is a perfect square. Try writing $u(x) = e^{4x}v(x)$.`,
    answer: String.raw`Basis $\{e^{4x}, x e^{4x}\}$. Dimension 2.`,
    steps: [
      String.raw`The characteristic polynomial is $(r - 4)^{2}$, which gives the solution $e^{4x}$.`,
      String.raw`For $u = e^{4x}v$, the differential expression $u'' - 8u' + 16u$ simplifies to $e^{4x}v''$. It vanishes exactly when $v'' = 0$, so $v(x) = A + Bx$.`,
      String.raw`The general solution $(A + Bx)e^{4x}$ shows the pair spans. The two functions have Wronskian 1 at $x = 0$, so they are independent.`,
    ],
  },
  {
    id: 'second-basis-complex-roots',
    skill: 'Real basis from complex roots',
    prompt: String.raw`Find a real basis for the solutions of $u'' + 2u' + 10u = 0$ on $\mathbb{R}$. Verify independence at $x = 0$.`,
    hint: 'Complete the square in the characteristic polynomial. Use Euler’s formula to get two real functions.',
    answer: String.raw`Basis $\{e^{-x} \cos(3x), e^{-x} \sin(3x)\}$. Dimension 2.`,
    steps: [
      String.raw`The polynomial is $(r + 1)^{2} + 9$. Its roots are $-1 \pm 3i$.`,
      String.raw`The real and imaginary parts of $e^{(-1 + 3i)x}$ give $f(x) = e^{-x} \cos(3x)$ and $g(x) = e^{-x} \sin(3x)$. Both are real solutions.`,
      String.raw`At zero, $f(0) = 1, g(0) = 0, f'(0) = -1$, and $g'(0) = 3$. Thus $W(0) = 3$. Independence and uniqueness for the second-order initial-value problem make the pair a basis.`,
    ],
  },
  {
    id: 'second-basis-parameter-zero',
    skill: 'Basis when a parameter vanishes',
    prompt: String.raw`Give a basis of the real solutions of $u'' - a^{2}u = 0$ on $[0, \ell]$ for every fixed $a \in \mathbb{R}$ and $\ell > 0$. Treat $a = 0$ separately.`,
    hint: String.raw`For $a \ne 0$, the roots are $a$ and $-a$. When $a = 0$, solve $u'' = 0$ directly.`,
    answer: String.raw`For $a \ne 0$, use $\{e^{ax}, e^{-ax}\}$. For $a = 0$, use $\{1, x\}$.`,
    steps: [
      String.raw`For $a \ne 0$, the distinct roots $a$ and $-a$ give $u(x) = A e^{ax} + B e^{-ax}$. The two functions have Wronskian $-2a$ at zero.`,
      String.raw`For $a = 0$, integrating $u'' = 0$ gives $u(x) = A + Bx$. The functions 1 and $x$ have Wronskian 1.`,
      'In each case the general solution gives spanning, and the Wronskian gives independence. The dimension is 2 in both cases.',
    ],
  },
  {
    id: 'second-basis-initial-data',
    skill: 'Basis adapted to initial values',
    prompt: String.raw`Find a basis $\{f, g\}$ for $u'' - 4u = 0$ with $(f(0), f'(0)) = (1, 0)$ and $(g(0), g'(0)) = (0, 1)$. Express the solution with $u(0) = 3$ and $u'(0) = -2$ in this basis.`,
    hint: String.raw`Use sums and differences of $e^{2x}$ and $e^{-2x}$. Differentiate the difference at zero to see how to scale it.`,
    answer: String.raw`$f = \frac{e^{2x} + e^{-2x}}{2}, g = \frac{e^{2x} - e^{-2x}}{4}$, and $u = 3f - 2g$.`,
    steps: [
      String.raw`The roots are $\pm 2$, so the sum and difference of the two exponentials both solve the equation.`,
      String.raw`Dividing the sum by 2 gives the initial pair $(1, 0)$. Dividing the difference by 4 gives $(0, 1)$. The Wronskian is 1 at zero, and every initial pair can be matched by a combination of $f$ and $g$.`,
      String.raw`The initial pair of $A f + B g$ is $(A, B)$, so the required solution is $3f - 2g$.`,
    ],
  },
  {
    id: 'second-basis-constraint',
    skill: 'Basis with a homogeneous constraint',
    prompt: String.raw`Let $W$ consist of the real solutions of $u'' + 4u = 0$ on $[0, \ell]$, where $\ell > 0$, satisfying $u(0) = 0$. Find a basis and the dimension of $W$.`,
    hint: String.raw`Solve the equation first. Then apply $u(0) = 0$ to see which coefficient survives.`,
    answer: String.raw`Basis $\{\sin(2x)\}$. Dimension 1.`,
    steps: [
      String.raw`The roots $\pm 2i$ give the general solution $u(x) = A \cos(2x) + B \sin(2x)$.`,
      String.raw`The initial condition reads $u(0) = A$, so the permissible solutions are exactly $B \sin(2x)$.`,
      String.raw`The derivative of $\sin(2x)$ at zero is 2, so it is a nonzero function. The singleton spans $W$ and is independent.`,
    ],
  },
  {
    id: 'second-kernel-proof',
    skill: 'One-sided proof of the subspace test',
    prompt: String.raw`Fix real coefficients $\alpha, b, c$ with $\alpha \ne 0$. Prove that the solutions of $\alpha u'' + bu' + cu = 0$ form a subspace of $C^{2}[0, \ell]$. Use a one-sided chain for closure.`,
    hint: String.raw`Write $L(u) = \alpha u'' + bu' + cu$. Start with $L(\lambda u + \mu v)$ for two solutions $u$ and $v$ and real scalars $\lambda$ and $\mu$.`,
    answer: String.raw`The solution space is $\ker L$, a subspace of $C^2[0,\ell]$.`,
    steps: [
      String.raw`$L(0) = \alpha \cdot 0 + b\cdot 0 + c\cdot 0 = 0$, so the zero function belongs to the solution set.`,
      String.raw`By the linearity of differentiation, $L(\lambda u + \mu v) = \lambda (\alpha u'' + bu' + cu) + \mu (\alpha v'' + bv' + cv) = \lambda L(u) + \mu L(v) = 0$.`,
      'Thus every real linear combination of two solutions is a solution. The subspace criterion applies under the inherited operations.',
    ],
  },
  {
    id: 'second-forced-subspace',
    skill: 'Forced solutions and their homogeneous basis',
    prompt: String.raw`Decide whether the solutions of $u'' - 4u = 8$ form a subspace of $C^{2}[0, \ell]$. Find one particular solution and use a homogeneous basis to describe all solutions.`,
    hint: String.raw`Test the zero function, then try a constant particular solution. Compare any solution with that constant using $L(u) = u'' - 4u$.`,
    answer: String.raw`The zero function is outside the solution set. All solutions have the form $-2 + A e^{2x} + B e^{-2x}$.`,
    steps: [
      String.raw`$L(0) = 0$, so the zero function fails the equation. For the constant function $p(x) = -2$, $L(p) = 0 - 4(-2) = 8$.`,
      String.raw`For any solution $u$, $L(u-p)=L(u)-L(p)=8-8=0$. Conversely, for any homogeneous solution $v$, $L(p+v)=L(p)+L(v)=8$.`,
      String.raw`The homogeneous equation has distinct roots $\pm 2$, so $\{e^{2x}, e^{-2x}\}$ is its basis. Adding $p$ to each homogeneous solution gives the whole forced solution set.`,
    ],
  },
]
