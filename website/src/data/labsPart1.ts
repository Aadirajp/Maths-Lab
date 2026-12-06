import type { LabSheet } from '../types/maths';

export const LABS_PART_1: LabSheet[] = [
  {
    id: 'lab-01',
    order: 1,
    sheetLabel: 'Lab Sheet 1',
    pdfHeaderTitle: 'Algebraic Expressions — LAB Sheet 1',
    title: 'Algebraic Expressions & Linear Modeling',
    shortTitle: 'Algebraic Expressions',
    topicTag: 'Algebra & Modeling',
    overview:
      'Covers translating verbal statements into algebraic expressions, identifying variables/coefficients/constants, simplifying terms, solving linear systems from word problems, relative motion, weighted ratios, and engineering shrinkage formulas.',
    coreConcepts: [
      'Translating verbal phrases and parity structures like $(2k+1)^2 = 4k^2 + 4k + 1$ into algebraic proofs.',
      'Distinguishing variables, coefficients, and constants in expressions such as $5x - 3y + 7$.',
      'Formulating linear sequence models $U_n = an + b$ from constant daily/step rates.',
      'Using signed vs absolute comparisons ($T_O - T_G$ vs $|T_O - T_G|$) when analyzing data.',
      'Modeling systems of linear equations: relative speeds on a line or circle, weighted mixtures, investment time-capital ratios, and concrete drying shrinkage.',
    ],
    keyFormulas: [
      {
        label: 'Linear Growth Model',
        expression: 'U_n = an + b,\\quad U_n - U_{n-1} = a',
        notes: 'Constant difference $a$ with initial shift determined by $U_1 = a + b$ (Q6).',
      },
      {
        label: 'Odd Integer Square Identity',
        expression: '(2k+1)^2 = 4k^2 + 4k + 1,\\quad (2k+1)^2 - (2k+1) = 2k(2k+1)',
        notes: 'The difference between any odd square and the integer itself is even (Q5).',
      },
      {
        label: 'Circular / Track Relative Speed',
        expression: 'v_1 + v_2 = \\frac{D}{t_{\\text{opp}}},\\quad v_1 - v_2 = \\frac{D}{t_{\\text{same}}}',
        notes: 'For tram intervals with walking observer: $T = \\frac{2t_{\\text{same}}t_{\\text{opp}}}{t_{\\text{same}}+t_{\\text{opp}}}$ (Q10, Q16).',
      },
      {
        label: 'Concrete Drying Shrinkage',
        expression: 'S = \\frac{0.032w - 2.5}{10000}',
        notes: '$S$ is fractional length loss; $w$ is water content in $\\text{kg/m}^3$ (Q18).',
      },
    ],
    workedExamples: [
      {
        id: 'lab1-ex1',
        sourceRef: 'Lab 1 · Q6 (Easy)',
        title: 'Linear Reading Progression Model',
        difficulty: 'Easy',
        problem:
          'A student reads $U_n = an + b$ pages by the end of day $n$, increasing by a constant 5 pages per day, with $U_1 = 12$ pages on day 1.',
        steps: [
          'The constant daily increase equals $U_n - U_{n-1} = (an + b) - (a(n-1)+b) = a$, so $a = 5$.',
          'Substitute $n = 1$ and $a = 5$ into $U_1 = 12$: $5(1) + b = 12 \\implies b = 7$.',
          'Check $U_1 = 5(1)+7 = 12$ and $U_2 = 5(2)+7 = 17$ (daily jump of 5 pages).',
        ],
        finalAnswer: '$a = 5,\\; b = 7,\\; U_n = 5n + 7$',
      },
      {
        id: 'lab1-ex2',
        sourceRef: 'Lab 1 · Q10 (Medium)',
        title: 'Tram Departure Interval from Observer Timing',
        difficulty: 'Medium',
        problem:
          'Walking along a tram line at constant speed, trams overtake you every $12\\text{ min}$ and pass you in the opposite direction every $4\\text{ min}$. Find the constant time interval $T$ between tram departures.',
        steps: [
          'Let $v_t$ be tram speed, $v_w$ be walker speed, and $d = v_t T$ be the spacing between consecutive trams.',
          'Same-direction catch-up occurs every $12 = \\frac{d}{v_t - v_w}$, so $v_t - v_w = \\frac{v_t T}{12}$.',
          'Opposite-direction pass occurs every $4 = \\frac{d}{v_t + v_w}$, so $v_t + v_w = \\frac{v_t T}{4}$.',
          'Add the two equations to eliminate $v_w$: $2v_t = v_t T\\left(\\frac{1}{12} + \\frac{1}{4}\\right) = v_t T\\cdot\\frac{1}{3}$.',
          'Divide by $v_t$: $2 = \\frac{T}{3} \\implies T = 6\\text{ minutes}$.',
        ],
        finalAnswer: '$6\\text{ minutes}$',
      },
      {
        id: 'lab1-ex3',
        sourceRef: 'Lab 1 · Q18 (Challenging)',
        title: 'Concrete Beam Drying Shrinkage Calculation',
        difficulty: 'Challenging',
        problem:
          'Using $S = \\frac{0.032w - 2.5}{10000}$: (a) Find the dried length of a $12.025\\text{ m}$ beam made with $w = 250\\text{ kg/m}^3$ water. (b) If a $10.014\\text{ m}$ beam dries to $10.009\\text{ m}$, estimate $w$.',
        steps: [
          'Part (a): $S = \\frac{0.032(250) - 2.5}{10000} = \\frac{8 - 2.5}{10000} = 0.00055$.',
          'Length lost is $12.025 \\times 0.00055 \\approx 0.00661\\text{ m}$, so dried length $= 12.025(1 - 0.00055) \\approx 12.0184\\text{ m}$.',
          'Part (b): Fractional shrinkage $S = \\frac{10.014 - 10.009}{10.014} = \\frac{0.005}{10.014} \\approx 0.0004993$.',
          'Solve $0.032w - 2.5 = 10000 S \\approx 4.993 \\implies 0.032w \\approx 7.493 \\implies w \\approx 234.16\\text{ kg/m}^3$.',
        ],
        finalAnswer: '(a) $\\approx 12.0184\\text{ m}$  |  (b) $w \\approx 234.16\\text{ kg/m}^3$',
      },
    ],
    pitfalls: [
      {
        title: 'Unsigned $|T_O - T_G|$ Discards Direction',
        sourceRef: 'Lab 1 · Q7',
        explanation:
          'Comparing daily highs with $|T_O - T_G|$ only reports temperature gap size, whereas signed $T_O - T_G$ tells you both magnitude and which city was warmer.',
      },
      {
        title: 'Weighted Capital $\\times$ Time in Partnerships',
        sourceRef: 'Lab 1 · Q19',
        explanation:
          'Splitting profit solely by capital ratio $2:3:5$ ignores duration. Multiply investment by months ($2\\cdot 12 : 3\\cdot 8 : 5\\cdot 6 = 4:4:5$) before dividing ₹$1,56,000$.',
      },
    ],
    problemCounts: { easy: 6, medium: 7, challenging: 6 },
  },
  {
    id: 'lab-02',
    order: 2,
    sheetLabel: 'Lab Sheet 2',
    pdfHeaderTitle: 'Quadratic Equations — LAB Sheet 2',
    title: 'Quadratic Equations, Discriminant & Vieta',
    shortTitle: 'Quadratic Equations',
    topicTag: 'Quadratics',
    overview:
      'Focuses on solving quadratics by square roots, completing the square, discriminant root counting, Vieta sum/product relations, disguised exponential/radical quadratics, and applied models for wind trips, projectiles, thin lenses, and deep wells.',
    coreConcepts: [
      'Completing the square and classifying real roots using the discriminant $D = b^2 - 4ac$.',
      'Converting equations like $1 + 2^n + 2^{2n} = 73$ or $\\frac{\\sqrt{d}}{4} + \\frac{d}{1090} = 3$ into quadratics via substitution.',
      'Deriving and applying Vieta’s formulas $\\alpha + \\beta = -b/a$ and $\\alpha\\beta = c/a$ to build transformed quadratics or optimize symmetric expressions.',
      'Diagnosing student coefficient errors and finding shared roots between two quadratic equations.',
      'Checking physical domain bounds (e.g., lens distances $x, y > 0$ or maximum projectile altitude) to reject invalid roots.',
    ],
    keyFormulas: [
      {
        label: 'Quadratic Formula & Discriminant',
        expression: 'x = \\frac{-b \\pm \\sqrt{D}}{2a},\\quad D = b^2 - 4ac',
        notes: '$D>0$: 2 distinct real roots; $D=0$: 1 repeated real root; $D<0$: no real roots.',
      },
      {
        label: 'Vieta’s Sum & Product',
        expression: '\\alpha + \\beta = -\\frac{b}{a},\\quad \\alpha\\beta = \\frac{c}{a},\\quad |\\alpha - \\beta| = \\frac{\\sqrt{b^2-4ac}}{|a|}',
        notes: 'Used in Q5, Q8, Q9, Q11, and Q13.',
      },
      {
        label: 'Projectile & Well Depth Models',
        expression: 'h(t) = -16t^2 + 800t,\\qquad \\frac{\\sqrt{d}}{4} + \\frac{d}{1090} = 3',
        notes: 'Max height of projectile occurs at vertex $t = 25\\text{ s}$ ($10{,}000\\text{ ft}$, Q15).',
      },
      {
        label: 'Thin-Lens Equation',
        expression: '\\frac{1}{F} = \\frac{1}{x} + \\frac{1}{y}',
        notes: 'With $F = 4.8\\text{ cm}$ and $y = x - 4$, physical solution requires $x > 4$ (Q16).',
      },
    ],
    workedExamples: [
      {
        id: 'lab2-ex1',
        sourceRef: 'Lab 2 · Q8 (Medium)',
        title: 'Recovering True Roots from Miscopied Coefficients',
        difficulty: 'Medium',
        problem:
          'Solving $x^2 + bx + c = 0$, one student miscopies $b$ and obtains roots $-6$ and $1$; a second miscopies $c$ and obtains roots $2$ and $3$. Find the true roots.',
        steps: [
          'Student 1 copied $c$ accurately, so product of true roots equals $(-6)(1) = -6 \\implies c = -6$.',
          'Student 2 copied $b$ accurately, so sum of true roots equals $2 + 3 = 5 \\implies -b = 5 \\implies b = -5$.',
          'The true equation is $x^2 - 5x - 6 = 0$, which factors as $(x - 6)(x + 1) = 0$.',
        ],
        finalAnswer: '$x = -1$ and $x = 6$',
      },
      {
        id: 'lab2-ex2',
        sourceRef: 'Lab 2 · Q13 (Medium)',
        title: 'Constructing a Transformed Quadratic from Roots',
        difficulty: 'Medium',
        problem:
          'If $3p^2 = 5p + 2$ and $3q^2 = 5q + 2$ with $p \\neq q$, form the quadratic equation whose roots are $3p - 2q$ and $3q - 2p$.',
        steps: [
          'Both $p, q$ satisfy $3x^2 - 5x - 2 = 0$, so by Vieta’s formulas $p + q = \\frac{5}{3}$ and $pq = -\\frac{2}{3}$.',
          'New sum of roots: $(3p - 2q) + (3q - 2p) = p + q = \\frac{5}{3}$.',
          'Compute $p^2 + q^2 = (p+q)^2 - 2pq = \\frac{25}{9} + \\frac{4}{3} = \\frac{37}{9}$.',
          'New product: $(3p-2q)(3q-2p) = 13pq - 6(p^2+q^2) = 13\\left(-\\frac{2}{3}\\right) - 6\\left(\\frac{37}{9}\\right) = -\\frac{26}{3} - \\frac{74}{3} = -\\frac{100}{3}$.',
          'Thus $x^2 - \\frac{5}{3}x - \\frac{100}{3} = 0$, or $3x^2 - 5x - 100 = 0$.',
        ],
        finalAnswer: '$3x^2 - 5x - 100 = 0$',
      },
      {
        id: 'lab2-ex3',
        sourceRef: 'Lab 2 · Q14 (Challenging)',
        title: 'Airplane Round-Trip Wind Speed',
        difficulty: 'Challenging',
        problem:
          'An airplane flies a $1000\\text{ km}$ round trip ($500\\text{ km}$ each way) in $10\\text{ hours}$ with no wind. With a constant wind $k\\text{ km/hr}$ along the route, the round trip takes $25\\text{ minutes}$ longer. Find $k$.',
        steps: [
          'No-wind airspeed is $v = \\frac{1000}{10} = 100\\text{ km/hr}$.',
          'Total time with wind is $10 + \\frac{25}{60} = \\frac{125}{12}\\text{ hr}$.',
          'Equation: $\\frac{500}{100+k} + \\frac{500}{100-k} = \\frac{125}{12}$.',
          'Simplify left side: $\\frac{100{,}000}{10000 - k^2} = \\frac{125}{12} \\implies 10000 - k^2 = 800 \\times 12 = 9600$.',
          'Hence $k^2 = 400 \\implies k = 20\\text{ km/hr}$ (taking $k > 0$).',
        ],
        finalAnswer: '$k = 20\\text{ km/hr}$',
      },
    ],
    pitfalls: [
      {
        title: 'Forgetting Physical Bounds Rejects Valid-Looking Roots',
        sourceRef: 'Lab 2 · Q15 & Q16',
        explanation:
          'In Q16, $x = 1.6\\text{ cm}$ satisfies the algebra but yields negative image distance $y = -2.4\\text{ cm}$. In Q15, check vertex max $10{,}000\\text{ ft}$ before hunting for $t$ at $2\\text{ miles} = 10{,}560\\text{ ft}$.',
      },
      {
        title: 'Double-Counting Repeated vs Distinct Roots',
        sourceRef: 'Lab 2 · Q6',
        explanation:
          'When $D = 0$ in $x^2 - 2\\sqrt{2}x + c = 0$, the single repeated root is $x = \\sqrt{2}$—real and irrational, not rational.',
      },
    ],
    problemCounts: { easy: 7, medium: 6, challenging: 5 },
  },
  {
    id: 'lab-03',
    order: 3,
    sheetLabel: 'Lab Sheet 3',
    pdfHeaderTitle: 'Inequalities — LAB Sheet 3',
    title: 'Linear, Quadratic & Absolute Inequalities',
    shortTitle: 'Inequalities',
    topicTag: 'Inequalities',
    overview:
      'Covers linear, compound, quadratic, rational, and absolute-value inequalities, interval bounds on quotients, quadratic minimum constraints, exponential integer bounds, and engineering tolerances (temperature lapse rate, safe stopping speed, manufacturing profit, thermal safety, and height ranges).',
    coreConcepts: [
      'Reversing inequality direction only when multiplying or dividing by a negative quantity.',
      'Solving $x^2 - bx + c \\le 0$ via factoring and sign testing rather than taking one-sided square roots.',
      'Intersecting simultaneous systems that yield bounded integer counts or empty sets $\\emptyset$.',
      'Maximizing/minimizing fractional bounds $a/b$ using extreme endpoint pairings ($\\max a / \\min b$).',
      'Applying quadratic and absolute tolerances in real-world engineering safety & profit models.',
    ],
    keyFormulas: [
      {
        label: 'Absolute Value Inequalities ($k > 0$)',
        expression: '|u| < k \\iff -k < u < k,\\qquad |u| \\ge k \\iff u \\le -k \\text{ or } u \\ge k',
        notes: 'Cornerstone for Q3, Q6, Q10, Q12, and Q18.',
      },
      {
        label: 'Safe Stopping Distance',
        expression: 'd = v + \\frac{v^2}{20} \\le 240 \\implies 0 \\le v \\le 60\\text{ ft/min}',
        notes: 'Factor $(v+80)(v-60)\\le 0$ and enforce $v \\ge 0$ (Q13).',
      },
      {
        label: 'Profit Quadratic Inequality',
        expression: 'P(x) = 12x - 2000 - 0.0025x^2 \\ge 2400 \\implies 400 \\le x \\le 4400',
        notes: 'Revenue $20x$ minus nonlinear cost $2000 + 8x + 0.0025x^2$ (Q14).',
      },
      {
        label: 'Ordered Ratio Chain ($0 < a/b < c/d < 1$)',
        expression: '1 < \\frac{d}{c} < \\frac{b+d}{a+c} < \\frac{b}{a} < \\frac{bd}{ac}',
        notes: 'Proven via mediant property and scaling by $> 1$ (Q15).',
      },
    ],
    workedExamples: [
      {
        id: 'lab3-ex1',
        sourceRef: 'Lab 3 · Q6 (Easy)',
        title: 'Counting Integer Solutions of Simultaneous Absolute Bounds',
        difficulty: 'Easy',
        problem: 'Find all integers $x$ satisfying both $|x| + 1 > 3$ and $|x - 1| < 3$.',
        steps: [
          'First inequality: $|x| > 2 \\implies x < -2$ or $x > 2$.',
          'Second inequality: $-3 < x - 1 < 3 \\implies -2 < x < 4$.',
          'Intersect both intervals: the numbers strictly between $-2$ and $4$ that also satisfy $x > 2$ give $2 < x < 4$.',
          'The only integer in $(2, 4)$ is $x = 3$.',
        ],
        finalAnswer: '$1$ integer ($x = 3$)',
      },
      {
        id: 'lab3-ex2',
        sourceRef: 'Lab 3 · Q14 (Challenging)',
        title: 'Production Volume for Target Profit',
        difficulty: 'Challenging',
        problem:
          'Revenue is $R = 20x$ and cost is $C = 2000 + 8x + 0.0025x^2$. Find integer units $x$ giving profit $P \\ge 2400$.',
        steps: [
          'Form profit: $P = 20x - (2000 + 8x + 0.0025x^2) = 12x - 2000 - 0.0025x^2$.',
          'Set $12x - 2000 - 0.0025x^2 \\ge 2400 \\iff 0.0025x^2 - 12x + 4400 \\le 0$.',
          'Multiply by $400$: $x^2 - 4800x + 1{,}760{,}000 \\le 0$.',
          'Factor: $(x - 400)(x - 4400) \\le 0$.',
        ],
        finalAnswer: 'Integers $400 \\le x \\le 4400$',
      },
      {
        id: 'lab3-ex3',
        sourceRef: 'Lab 3 · Q16 (Challenging)',
        title: 'Largest Integer Exponent Bound',
        difficulty: 'Challenging',
        problem: 'Find the greatest integer $x$ satisfying $3^{20} > 32^x$.',
        steps: [
          'Rewrite $32^x = 2^{5x}$, so $3^{20} > 2^{5x} \\iff 3^4 > 2^x$ after taking $5$th roots.',
          'Check $3^4 = 81$. Since $2^6 = 64 < 81 < 128 = 2^7$, we have $2^6 < 3^4 < 2^7$.',
          'Raising to the 5th power verifies $32^6 = 2^{30} < 3^{20} < 2^{35} = 32^7$.',
        ],
        finalAnswer: '$x = 6$',
      },
    ],
    pitfalls: [
      {
        title: 'Never Multiply an Inequality by an Unknown-Sign Variable $x$',
        sourceRef: 'Lab 3 · Q5',
        explanation:
          'In $\\frac{6}{x} > 0$, multiplying by $x$ without checking sign misses that $x$ must be strictly positive ($x > 0$) before intersecting with $x^2 + x - 30 > 0$.',
      },
      {
        title: 'Max Ratio Uses Max Numerator Over Min Denominator',
        sourceRef: 'Lab 3 · Q7',
        explanation:
          'Given $1.2 \\le a \\le 5.1$ and $3 \\le b \\le 6$, the largest value of $a/b$ is $5.1 / 3 = 1.7$, NOT $5.1 / 6$.',
      },
    ],
    problemCounts: { easy: 6, medium: 7, challenging: 5 },
  },
  {
    id: 'lab-04',
    order: 4,
    sheetLabel: 'Lab Sheet 4',
    pdfHeaderTitle: 'Logs and Exponents — LAB Sheet 4',
    title: 'Exponents, Logarithms & Exponential Growth',
    shortTitle: 'Logs & Exponents',
    topicTag: 'Logs & Exponents',
    overview:
      'Covers laws of integer and fractional exponents, exponential-logarithmic conversion, log identities, sound decibels, compound interest, viral/bacterial growth, scientific scale estimation (atmosphere vs Earth mass, bacterial volume vs Sun), and diagnosing additive vs multiplicative growth errors.',
    coreConcepts: [
      'Simplifying negative and fractional powers such as $64^{-4/3}$ and $(4/9)^{-3/2}$.',
      'Distinguishing multiplicative cancellation $\\frac{5^5\\cdot 5^2}{5}$ from additive numerators $\\frac{5^5+5^2}{5}$.',
      'Applying log laws and reciprocal change-of-base $\\log_A B = 1/\\log_B A$.',
      'Solving doubling-time and threshold problems for bacterial binary fission, compound interest, and AI dataset scaling.',
      'Working on logarithmic scales like sound intensity $B = 10\\log_{10}(I/I_0)$.',
    ],
    keyFormulas: [
      {
        label: 'Exponent & Radical Rules',
        expression: 'a^m a^n = a^{m+n},\\quad \\frac{a^m}{a^n} = a^{m-n},\\quad a^{-p/q} = \\frac{1}{(\\sqrt[q]{a})^p}',
        notes: 'Applies only to products/quotients—never cancel across $+$ or $-$ (E1).',
      },
      {
        label: 'Logarithm Identities',
        expression: '\\log_b(xy)=\\log_b x+\\log_b y,\\quad \\log_b\\!\\left(\\frac{x}{y}\\right)=\\log_b x-\\log_b y,\\quad \\log_A B = \\frac{1}{\\log_B A}',
        notes: 'Used in E4, E7, and C4 ($\\log_A B = \\log_B A, A\\neq B \\implies AB = 1$).',
      },
      {
        label: 'Exponential Growth & Doubling Time',
        expression: 'S_n = S_0(1+r)^n,\\qquad T_{\\text{double}} = \\frac{\\ln 2}{\\ln(1+r)}',
        notes: 'For AI dataset $+25\\%$/week: $S_n = 12(1.25)^n$, $T_{\\text{double}} \\approx 3.11\\text{ weeks}$ (C6).',
      },
      {
        label: 'Decibel Sound Scale',
        expression: 'B = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right)\\text{ dB}',
        notes: 'An intensity $I = 100I_0$ increases loudness by $20\\text{ dB}$ (M7).',
      },
    ],
    workedExamples: [
      {
        id: 'lab4-ex1',
        sourceRef: 'Lab 4 · M4 (Medium)',
        title: 'Exponential Doubling Backward from Full Jar',
        difficulty: 'Medium',
        problem:
          'A single bacterium divides every hour, filling a jar completely at 12:00 midnight. When was it half full, $1/8$ full, and when would 2 starting bacteria fill it?',
        steps: [
          'Because population doubles every hour, halving works backwards by 1 hour: half full occurs at $11:00\\text{ PM}$.',
          '$1/8 = (1/2)^3$, which is 3 doublings before midnight: $12:00 - 3\\text{ hr} = 9:00\\text{ PM}$.',
          'Starting with 2 bacteria skips the first hour ($1 \\to 2$), so the jar fills 1 hour earlier at $11:00\\text{ PM}$.',
        ],
        finalAnswer: 'Half: $11:00\\text{ PM}$ · $1/8$: $9:00\\text{ PM}$ · 2 starters: $11:00\\text{ PM}$',
      },
      {
        id: 'lab4-ex2',
        sourceRef: 'Lab 4 · C1 (Challenging)',
        title: 'Rationalizing Alternating Surd Fractions',
        difficulty: 'Challenging',
        problem: 'Simplify $2 + \\sqrt{2} + \\frac{1}{2+\\sqrt{2}} + \\frac{1}{\\sqrt{2}-2}$.',
        steps: [
          'Rationalize $\\frac{1}{2+\\sqrt{2}} = \\frac{2-\\sqrt{2}}{4-2} = \\frac{2-\\sqrt{2}}{2} = 1 - \\frac{\\sqrt{2}}{2}$.',
          'Rationalize $\\frac{1}{\\sqrt{2}-2} = \\frac{\\sqrt{2}+2}{2-4} = -\\frac{\\sqrt{2}+2}{2} = -1 - \\frac{\\sqrt{2}}{2}$.',
          'Add the two fractions: $\\left(1 - \\frac{\\sqrt{2}}{2}\\right) + \\left(-1 - \\frac{\\sqrt{2}}{2}\\right) = -\\sqrt{2}$.',
          'Combine with front terms: $2 + \\sqrt{2} - \\sqrt{2} = 2$.',
        ],
        finalAnswer: '$2$',
      },
      {
        id: 'lab4-ex3',
        sourceRef: 'Lab 4 · C6 (Challenging)',
        title: 'AI Dataset Scaling & Linear Misconception',
        difficulty: 'Challenging',
        problem:
          'A $12\\text{ GB}$ AI training dataset grows by $25\\%$ weekly: (a) formula $S_n$, (b) size after 4 weeks, (c) first week exceeding $40\\text{ GB}$, (d) why a student’s $12 + 4(0.25)(12) = 24\\text{ GB}$ is wrong.',
        steps: [
          'Each week multiplies by $1.25$, so $S_n = 12(1.25)^n$.',
          'At $n = 4$: $S_4 = 12\\left(\\frac{5}{4}\\right)^4 = 12\\cdot\\frac{625}{256} \\approx 29.30\\text{ GB}$.',
          'At $n = 5$, $S_5 \\approx 36.62\\text{ GB}$; at $n = 6$, $S_6 \\approx 45.78\\text{ GB} > 40\\text{ GB}$, so Week 6.',
          'The student applied simple/additive $25\\%$ only to the original $12\\text{ GB}$ rather than compounding $25\\%$ on each week’s expanded size.',
        ],
        finalAnswer: '$S_4 \\approx 29.30\\text{ GB}$, exceeds $40\\text{ GB}$ at Week $6$',
      },
    ],
    pitfalls: [
      {
        title: 'Using Linear Growth for Percentage Compounding',
        sourceRef: 'Lab 4 · C6(d) & M6(d)',
        explanation:
          'Adding $r\\cdot S_0$ each period underestimates exponential compounding $S_0(1+r)^n$. Always multiply by $(1+r)$ at every step.',
      },
      {
        title: 'Dividing Exponents Across Addition',
        sourceRef: 'Lab 4 · E1(b)',
        explanation:
          '$\\frac{5^5 + 5^2}{5} = 5^4 + 5 = 630$, NOT $5^6$. Unlike $\\frac{5^5\\cdot 5^2}{5}$, you must divide every summed term by $5$.',
      },
    ],
    problemCounts: { easy: 8, medium: 7, challenging: 6 },
  },
  {
    id: 'lab-05',
    order: 5,
    sheetLabel: 'Lab Sheet 5',
    pdfHeaderTitle: 'Divisibility, GCD/HCF, LCM and Euclidean Algorithm — LAB Sheet',
    title: 'Divisibility, GCD/HCF, LCM & Euclid',
    shortTitle: 'GCD, LCM & Euclid',
    topicTag: 'Number Theory',
    overview:
      'Covers prime factorization, GCD and LCM via exponent min/max, Euclidean Algorithm vs repeated subtraction, Bézout’s identity, tiling & synchronized cycles, inclusion-exclusion, and visual geometric intuition (meshed gears, water buckets, and rectangle-to-square tiling).',
    coreConcepts: [
      'Fundamental Theorem of Arithmetic: prime power decompositions for $\\gcd$ (min powers) and $\\operatorname{lcm}$ (max powers).',
      'Using $\\gcd(a,b)\\cdot\\operatorname{lcm}(a,b) = ab$ to find missing numbers (valid for pairs of positive integers).',
      'Executing the Euclidean Algorithm via division remainders and reversing steps for Bézout coefficients $ax+by=\\gcd(a,b)$.',
      'Analyzing why Fibonacci consecutive pairs are worst-case inputs where division and subtraction behave tightly.',
      'Geometric & physical equivalents: gear tooth engagement ($\\gcd(m,n)=1$), bucket measurability ($\\gcd(a,b)\\mid c$), and greedy square tiling leaving final square side $\\gcd(m,n)$.',
    ],
    keyFormulas: [
      {
        label: 'Prime-Power & Product Identity',
        expression: '\\gcd(a,b)\\cdot\\operatorname{lcm}(a,b) = ab',
        notes: '$\\gcd(a,b) = \\operatorname{lcm}(a,b) \\iff a = b$ (Q10).',
      },
      {
        label: 'Euclidean Algorithm & Bézout’s Identity',
        expression: '\\gcd(a,b) = \\gcd(b, a \\bmod b),\\qquad ax + by = \\gcd(a,b)',
        notes: 'Quotient-remainder leaps replace multiple subtraction steps at once (Q21, Q27).',
      },
      {
        label: 'Water-Bucket & Meshed-Gear Criteria',
        expression: 'c \\text{ measurable} \\iff \\gcd(a,b) \\mid c;\\qquad \\text{all teeth meet} \\iff \\gcd(m,n) = 1',
        notes: 'From the Lab 5 Visualisation & Thinking Checks.',
      },
    ],
    workedExamples: [
      {
        id: 'lab5-ex1',
        sourceRef: 'Lab 5 · Q21 (Medium)',
        title: 'Euclidean Algorithm & Bézout Coefficients',
        difficulty: 'Medium',
        problem: 'Compute $\\gcd(270, 504)$ and express it as $270x + 504y$ for integers $x, y$.',
        steps: [
          'Divide repeatedly: $504 = 270(1) + 234$; $270 = 234(1) + 36$; $234 = 36(6) + 18$; $36 = 18(2) + 0$. Thus $\\gcd = 18$.',
          'Back-substitute remainders: $18 = 234 - 6(36)$.',
          'Replace $36 = 270 - 234$: $18 = 234 - 6(270 - 234) = 7(234) - 6(270)$.',
          'Replace $234 = 504 - 270$: $18 = 7(504 - 270) - 6(270) = 7(504) - 13(270)$.',
        ],
        finalAnswer: '$\\gcd = 18 = 270(-13) + 504(7)$ (or $270(15) + 504(-8)$)',
      },
      {
        id: 'lab5-ex2',
        sourceRef: 'Lab 5 · Q22 (Medium)',
        title: 'Minimum Identical Square Stones for a Courtyard',
        difficulty: 'Medium',
        problem:
          'A rectangular courtyard measures $20\\text{ m }16\\text{ cm}$ by $15\\text{ m }60\\text{ cm}$. Find the least number of identical square stones needed to pave it.',
        steps: [
          'Convert to centimeters: $2016\\text{ cm}$ by $1560\\text{ cm}$.',
          'Maximum square stone side is $\\gcd(2016, 1560)$: $2016 = 1560(1) + 456$; $1560 = 456(3) + 192$; $456 = 192(2) + 72$; $192 = 72(2) + 48$; $72 = 48(1) + 24$; $48 = 24(2)$. So side $= 24\\text{ cm}$.',
          'Count tiles along each side: $\\frac{2016}{24} = 84$ and $\\frac{1560}{24} = 65$.',
          'Multiply: $84 \\times 65 = 5460$ stones.',
        ],
        finalAnswer: '$5460$ stones (side $24\\text{ cm}$)',
      },
      {
        id: 'lab5-ex3',
        sourceRef: 'Lab 5 · Q26 (Challenging)',
        title: 'Exactly Two Visitors in 365 Days',
        difficulty: 'Challenging',
        problem:
          'Ali visits every 3 days, Bob every 4 days, and Hitesh every 5 days. All visited yesterday (day 0). Over the next 365 days, on how many days do exactly two friends visit?',
        steps: [
          'Pair cycles: Ali & Bob every $\\operatorname{lcm}(3,4)=12$ days ($\\lfloor 365/12 \\rfloor = 30$).',
          'Ali & Hitesh every $\\operatorname{lcm}(3,5)=15$ days ($\\lfloor 365/15 \\rfloor = 24$).',
          'Bob & Hitesh every $\\operatorname{lcm}(4,5)=20$ days ($\\lfloor 365/20 \\rfloor = 18$).',
          'All three together every $\\operatorname{lcm}(3,4,5)=60$ days ($\\lfloor 365/60 \\rfloor = 6$).',
          'Subtract each pair’s all-three overlaps: $(30-6) + (24-6) + (18-6) = 24 + 18 + 12 = 54$ days.',
        ],
        finalAnswer: '$54$ days',
      },
    ],
    pitfalls: [
      {
        title: 'Counting Double Divisors Twice in "Or, Not Both"',
        sourceRef: 'Lab 5 · Q12 & Q26',
        explanation:
          'Multiples of 5 or 7 (not both) under 101 must subtract multiples of 35 TWICE: $20 + 14 - 2(2) = 30$, not $32$.',
      },
      {
        title: 'Choosing the Wrong Two Consecutive Divisors',
        sourceRef: 'Lab 5 · Q17',
        explanation:
          'If 8 and 9 are false, $\\operatorname{lcm}(1..7, 10) = 420$, whereas if 7 and 8 are false, $\\operatorname{lcm}(1..6, 9, 10) = 180 < 420$.',
      },
    ],
    problemCounts: { easy: 10, medium: 13, challenging: 4 },
  },
  {
    id: 'lab-06',
    order: 6,
    sheetLabel: 'Lab Sheet 6',
    pdfHeaderTitle: 'Modular Arithmetic — LAB Sheet',
    title: 'Modular Arithmetic, Congruences & Luhn',
    shortTitle: 'Modular Arithmetic',
    topicTag: 'Modular Arithmetic',
    overview:
      'Covers the division algorithm (including negative dividends), modular congruence classes, clock/calendar/polygon wrap-around, modular powers & Fermat’s Little Theorem, CRT-like constant remainder systems, factorial convergence mod 9, and Luhn credit card checksums.',
    coreConcepts: [
      'Writing negative integers in standard quotient-remainder form $N = dq + r$ with $0 \\le r < d$.',
      'Reducing sums, products, and large exponents modulo $m$ step by step.',
      'Finding cyclic period lengths for powers ($3^{99} \\bmod 13$, units digit of $7^{777}$) and applying Fermat’s Little Theorem ($k^p \\equiv k \\pmod p$).',
      'Solving simultaneous negative-offset congruences using $\\operatorname{lcm} - r$ (e.g., $2520 - 1 = 2519$).',
      'Computing and repairing check digits via the Luhn mod-10 doubling algorithm.',
    ],
    keyFormulas: [
      {
        label: 'Division Algorithm (Non-Negative Remainder)',
        expression: 'N = d q + r,\\qquad 0 \\le r < d',
        notes: 'For $-16$ divided by $7$: $-16 = 7(-3) + 5$, so remainder is $5$ (Q3).',
      },
      {
        label: 'Modular Power & Fermat’s Little Theorem',
        expression: 'k^p \\equiv k \\pmod p \\quad (\\text{prime } p)',
        notes: 'Reduces $\\sum_{k=1}^{28} k^{29} \\bmod 29$ directly to $\\sum_{k=1}^{28} k \\equiv 0 \\pmod{29}$ (Q26).',
      },
      {
        label: 'Constant-Deficit Simultaneous Remainder',
        expression: 'n \\equiv -r \\pmod{m_1,\\dots,m_k} \\implies n = t\\cdot\\operatorname{lcm}(m_1,\\dots,m_k) - r',
        notes: 'Used in markers Q28 ($140-2=138$) and Q29 ($2520-1=2519$).',
      },
      {
        label: 'Luhn Checksum Algorithm',
        expression: 'S = \\sum_{\\text{odd from right}} d_i + \\sum_{\\text{even from right}} \\phi(2d_j) \\equiv 0 \\pmod{10}',
        notes: 'Where $\\phi(x) = x - 9$ if $x > 9$, else $x$ (Q32).',
      },
    ],
    workedExamples: [
      {
        id: 'lab6-ex1',
        sourceRef: 'Lab 6 · Q26 (Medium)',
        title: 'Summing 29th Powers Modulo 29',
        difficulty: 'Medium',
        problem: 'Find the remainder when $1^{29} + 2^{29} + 3^{29} + \\dots + 28^{29}$ is divided by $29$.',
        steps: [
          'Since $29$ is prime, Fermat’s Little Theorem gives $k^{29} \\equiv k \\pmod{29}$ for every integer $k$.',
          'Substitute each term: $\\sum_{k=1}^{28} k^{29} \\equiv \\sum_{k=1}^{28} k = \\frac{28 \\times 29}{2} = 14 \\times 29 \\pmod{29}$.',
          'Because $29$ is a factor of $14 \\times 29$, the sum is divisible by $29$.',
        ],
        finalAnswer: '$0$',
      },
      {
        id: 'lab6-ex2',
        sourceRef: 'Lab 6 · Q27(b) (Medium)',
        title: 'Finding Smallest $k > 0$ so $42 \\mid (9^{62} + k)$',
        difficulty: 'Medium',
        problem: 'Find the smallest positive integer $k$ such that $9^{62} + k$ is divisible by $42$.',
        steps: [
          'Factor $42 = 2 \\times 3 \\times 7$. Notice $9^{62}$ is odd ($\\equiv 1 \\pmod 2$) and divisible by $3$ ($\\equiv 0 \\pmod 3$).',
          'Modulo $7$: $9 \\equiv 2$, and $2^3 = 8 \\equiv 1 \\pmod 7$, so $9^{62} \\equiv 2^{62} = (2^3)^{20}\\cdot 2^2 \\equiv 1\\cdot 4 = 4 \\pmod 7$.',
          'Seek $r \\in \\{0..41\\}$ with $r \\equiv 1 \\pmod 2$, $r \\equiv 0 \\pmod 3$, $r \\equiv 4 \\pmod 7$: multiples of 3 that are odd $\\{3, 9, 15, 21, 27, 33, 39\\}$; $39 \\equiv 4 \\pmod 7$.',
          'So $9^{62} \\equiv 39 \\pmod{42}$, requiring $k = 42 - 39 = 3$.',
        ],
        finalAnswer: '$k = 3$',
      },
      {
        id: 'lab6-ex3',
        sourceRef: 'Lab 6 · Q32(c) (Challenging)',
        title: 'Solving Missing Digit $x$ via Luhn Checksum',
        difficulty: 'Challenging',
        problem: 'Find digit $x$ so that the 16-digit card `7992 7398 7x12 5623` passes the Luhn check.',
        steps: [
          'Index right-to-left starting at position 1 (`3`), and double digits at even positions ($2, 4, \\dots, 16$).',
          'Odd positions (un-doubled): $3 + 6 + 2 + x + 8 + 3 + 2 + 9 = 33 + x$.',
          'Even positions (doubled, $-9$ if $>9$): `2`->4, `5`->10(1), `1`->2, `7`->14(5), `9`->18(9), `7`->14(5), `9`->18(9), `7`->14(5). Sum $= 4+1+2+5+9+5+9+5 = 40$.',
          'Total $= 73 + x \\equiv 0 \\pmod{10} \\implies x = 7$.',
        ],
        finalAnswer: '$x = 7$',
      },
    ],
    pitfalls: [
      {
        title: 'Leaving Negative Remainders in Division Algorithm',
        sourceRef: 'Lab 6 · Q2 & Q3',
        explanation:
          'Writing $-47 = 5(-9) - 2$ gives remainder $-2$, violating $0 \\le r < 5$. Step quotient down to $-10$ so $-47 = 5(-10) + 3$.',
      },
      {
        title: 'Doubling from Left Instead of Right in Luhn',
        sourceRef: 'Lab 6 · Q32',
        explanation:
          'Luhn always doubles every second digit starting from the rightmost check digit (positions $2, 4, 6,\\dots$ from right).',
      },
    ],
    problemCounts: { easy: 16, medium: 11, challenging: 5 },
  },
];
