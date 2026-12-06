import type { LabSheet } from '../types/maths';

export const LABS_PART_2: LabSheet[] = [
  {
    id: 'lab-07',
    order: 7,
    sheetLabel: 'Lab Sheet 7 · Straight Lines',
    pdfHeaderTitle: 'Coordinate Geometry — Lab Sheet 9 : Lines',
    title: 'Coordinate Geometry: Straight Lines',
    shortTitle: 'Straight Lines',
    topicTag: 'Coordinate Geometry',
    overview:
      'Covers plotting quadrant shifts, matching graphical slopes ($m>0, m<0, m=0$, undefined), midpoint and Euclidean distance in sports/game coordinates, linear rate models, piecewise overtime wages, parallel/perpendicular lines, reflection across axes, and unit-square bisectors.',
    coreConcepts: [
      'Interpreting slope sign and magnitude from graphs, piecewise weather segments ($^{\\circ}\\text{F}/\\text{hr}$), and tank flow rates.',
      'Point-slope, slope-intercept, standard $Ax+By+C=0$, and double-intercept $\\frac{x}{a}+\\frac{y}{b}=1$ line forms.',
      'Parallel ($m_1 = m_2$) and perpendicular ($m_1 m_2 = -1$) trajectories plus exact foot-of-perpendicular intersections.',
      'Piecewise linear models such as regular vs $1.5\\times$ overtime wage brackets.',
      'Symmetry tricks: reflecting $x+3y+11=0$ across the $x$-axis via $y \\mapsto -y$, and unit-square area bisectors passing through $(1/2, 1/2)$.',
    ],
    keyFormulas: [
      {
        label: 'Distance, Midpoint & Slope',
        expression: 'd = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\\quad M = \\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right),\\quad m = \\frac{y_2-y_1}{x_2-x_1}',
        notes: 'Used in baseball throw (Q3), robot wizard range (Q5), and line equations (Q7).',
      },
      {
        label: 'Point-Slope & Double-Intercept Forms',
        expression: 'y - y_1 = m(x - x_1),\\qquad \\frac{x}{a} + \\frac{y}{b} = 1',
        notes: 'For equal-magnitude opposite-sign intercepts ($b = -a$), use $\\frac{x}{a} - \\frac{y}{a} = 1$ (Q14).',
      },
      {
        label: 'Parallel & Perpendicular Slopes',
        expression: 'm_{\\parallel} = m,\\qquad m_{\\perp} = -\\frac{1}{m}',
        notes: 'Valid for non-vertical/non-horizontal lines ($m \\neq 0$, Q9).',
      },
      {
        label: 'Overtime Piecewise Wage Function',
        expression: 'W(h) = \\begin{cases} 11h, & 0 \\le h \\le 40 \\\\ 440 + 16.5(h-40), & h > 40 \\end{cases}',
        notes: 'Overtime hours pay $1.5 \\times \\$11 = \\$16.50/\\text{hr}$ (Q10).',
      },
    ],
    workedExamples: [
      {
        id: 'lab7-ex1',
        sourceRef: 'Lab 7 (Lines) · Q9 (Medium)',
        title: 'Parallel, Perpendicular & Foot of Perpendicular for Robot Path',
        difficulty: 'Medium',
        problem:
          'A warehouse robot tracks along $3x - 2y + 8 = 0$ with charger at $P(4, -1)$. Find the perpendicular path from $P$ and the intersection point $Q$ on the track.',
        steps: [
          'Rewrite track in slope-intercept form: $y = \\frac{3}{2}x + 4$, so track slope is $m = \\frac{3}{2}$.',
          'Perpendicular slope is $m_{\\perp} = -\\frac{2}{3}$. Line through $P(4, -1)$: $y + 1 = -\\frac{2}{3}(x - 4) \\implies 2x + 3y - 5 = 0$.',
          'Solve $3x - 2y = -8$ and $2x + 3y = 5$: multiply by $3$ and $2$ to get $9x - 6y = -24$ and $4x + 6y = 10$.',
          'Add: $13x = -14 \\implies x = -\\frac{14}{13}$, then $3y = 5 - 2\\left(-\\frac{14}{13}\\right) = \\frac{93}{13} \\implies y = \\frac{31}{13}$.',
        ],
        finalAnswer: '$2x + 3y - 5 = 0$; intersection $Q\\left(-\\frac{14}{13}, \\frac{31}{13}\\right)$',
      },
      {
        id: 'lab7-ex2',
        sourceRef: 'Lab 7 (Lines) · Q12 (Challenge)',
        title: 'Slope-6 Line Bisecting the Unit Square',
        difficulty: 'Challenging',
        problem:
          'A line of slope $6$ bisects the unit square with vertices $(0,0), (1,0), (1,1), (0,1)$ into two congruent shapes. Find its $y$-intercept.',
        steps: [
          'Any straight line cutting a square into two congruent parts must pass through its symmetry center $\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$.',
          'Write point-slope form: $y - \\frac{1}{2} = 6\\left(x - \\frac{1}{2}\\right) = 6x - 3$.',
          'Set $x = 0$ to obtain the $y$-intercept: $y = -3 + \\frac{1}{2} = -\\frac{5}{2}$.',
        ],
        finalAnswer: '$y$-intercept $= -\\frac{5}{2}$',
      },
      {
        id: 'lab7-ex3',
        sourceRef: 'Lab 7 (Lines) · Q15 (Challenge)',
        title: 'Points on $3x + 5y = 15$ Equidistant from Coordinate Axes',
        difficulty: 'Challenging',
        problem: 'Find all points on $3x + 5y = 15$ equidistant from both the $x$-axis and $y$-axis.',
        steps: [
          'Distance to the axes requires $|x| = |y|$, giving two cases: $y = x$ or $y = -x$.',
          'Case $y = x$: $3x + 5x = 15 \\implies x = \\frac{15}{8}$, yielding $\\left(\\frac{15}{8}, \\frac{15}{8}\\right)$ in Quadrant I.',
          'Case $y = -x$: $3x - 5x = 15 \\implies -2x = 15 \\implies x = -\\frac{15}{2}, y = \\frac{15}{2}$, in Quadrant II.',
        ],
        finalAnswer: '$\\left(\\frac{15}{8}, \\frac{15}{8}\\right)$ and $\\left(-\\frac{15}{2}, \\frac{15}{2}\\right)$',
      },
    ],
    pitfalls: [
      {
        title: 'Checking Equal Distances vs Only $y = x$',
        sourceRef: 'Lab 7 (Lines) · Q15',
        explanation:
          'Points equidistant from both axes satisfy $|x| = |y|$, NOT just $y = x$. Omitting $y = -x$ drops the second solution $\\left(-\\frac{15}{2}, \\frac{15}{2}\\right)$.',
      },
      {
        title: 'Reflecting Across $x$-Axis Correctly',
        sourceRef: 'Lab 7 (Lines) · Q13',
        explanation:
          'Reflecting a line across the $x$-axis maps $(x, y) \\mapsto (x, -y)$, replacing $y$ with $-y$ in $x + 3y + 11 = 0$ to yield $x - 3y + 11 = 0$.',
      },
    ],
    problemCounts: { easy: 5, medium: 5, challenging: 4 },
  },
  {
    id: 'lab-08',
    order: 8,
    sheetLabel: 'Lab Sheet 8 · Circles',
    pdfHeaderTitle: 'Coordinate Geometry — Lab Sheet 10: Circles',
    title: 'Coordinate Geometry: Circles & Tangents',
    shortTitle: 'Circles',
    topicTag: 'Coordinate Geometry',
    overview:
      'Covers standard and general circle equations, translations, inside/on/outside classification, diameter endpoints, line-circle distance & chord length, radical-axis circle intersections, tangent wall impact, and circles tangent to both axes.',
    coreConcepts: [
      'Extracting center $(h, k)$ and radius $r$ from $(x-h)^2 + (y-k)^2 = r^2$ or by completing the square on $x^2 + y^2 + Dx + Ey + F = 0$.',
      'Classifying points relative to a circle by comparing squared distance $(x_0-h)^2 + (y_0-k)^2$ against $r^2$.',
      'Testing line-circle intersection (secant $d < r$, tangent $d = r$, disjoint $d > r$) and computing chord length $2\\sqrt{r^2 - d^2}$.',
      'Subtracting two circle equations to obtain the linear radical axis and solving intersections.',
      'Constructing tangents at a boundary point $(x_1, y_1)$ and shortest distance between external circles $d(C_1, C_2) - (r_1 + r_2)$.',
    ],
    keyFormulas: [
      {
        label: 'Standard Circle & Point-to-Line Distance',
        expression: '(x-h)^2+(y-k)^2=r^2,\\qquad d = \\frac{|Ah + Bk + C|}{\\sqrt{A^2+B^2}}',
        notes: 'Used for Wi-Fi range (Q7), secant/tangent test (Q8, Q10, Q15).',
      },
      {
        label: 'Chord Length & Shortest Circle Gap',
        expression: 'L_{\\text{chord}} = 2\\sqrt{r^2 - d^2},\\qquad d_{\\min} = |C_1 C_2| - (r_1 + r_2)',
        notes: 'Shortest gap applies when $|C_1C_2| > r_1 + r_2$ (Q13).',
      },
      {
        label: 'Tangent at $(x_1, y_1)$ on $x^2+y^2=r^2$',
        expression: 'x x_1 + y y_1 = r^2',
        notes: 'For slingshot breaking at $(4,3)$ on $x^2+y^2=25$, tangent is $4x + 3y = 25$ (Q12).',
      },
    ],
    workedExamples: [
      {
        id: 'lab8-ex1',
        sourceRef: 'Lab 8 (Circles) · Q10 (Medium)',
        title: 'Airspace Radar Chord & Closest Approach',
        difficulty: 'Medium',
        problem:
          'Radar at $S(10, 5)$ monitors radius $12\\text{ km}$. A jet flies along $y = x - 1$. Find the distance flown inside radar range and closest approach point.',
        steps: [
          'Rewrite flight line as $x - y - 1 = 0$. Distance from $S(10,5)$: $d = \\frac{|10 - 5 - 1|}{\\sqrt{1^2 + (-1)^2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2} < 12$.',
          'Chord length inside range: $2\\sqrt{12^2 - (2\\sqrt{2})^2} = 2\\sqrt{144 - 8} = 2\\sqrt{136} = 4\\sqrt{34}\\text{ km}$.',
          'Closest point lies along perpendicular through $(10,5)$ with slope $-1$: $y - 5 = -(x - 10) \\implies x + y = 15$.',
          'Solve with $y = x - 1$: $2x - 1 = 15 \\implies (8, 7)$.',
        ],
        finalAnswer: 'Chord $= 4\\sqrt{34}\\text{ km}$, closest point $(8, 7)$',
      },
      {
        id: 'lab8-ex2',
        sourceRef: 'Lab 8 (Circles) · Q12 (Challenge)',
        title: 'Slingshot Tangent Breaking Off Circle',
        difficulty: 'Challenging',
        problem:
          'A stone spins on $x^2 + y^2 = 25$ and snaps at $P(4, 3)$, continuing along the tangent to hit wall $y = x + 12$. Find the impact point.',
        steps: [
          'Radius to $P(4,3)$ has slope $\\frac{3}{4}$, so tangent slope is $-\\frac{4}{3}$.',
          'Tangent line: $y - 3 = -\\frac{4}{3}(x - 4) \\iff 4x + 3y = 25$.',
          'Substitute $y = x + 12$: $4x + 3(x + 12) = 25 \\implies 7x = -11 \\implies x = -\\frac{11}{7}$.',
          'Then $y = -\\frac{11}{7} + 12 = \\frac{73}{7}$.',
        ],
        finalAnswer: '$\\left(-\\frac{11}{7}, \\frac{73}{7}\\right)$',
      },
      {
        id: 'lab8-ex3',
        sourceRef: 'Lab 8 (Circles) · Q14 (Challenge)',
        title: 'Circles Tangent to Both Axes Passing Through $(9, 2)$',
        difficulty: 'Challenging',
        problem: 'Find equations of all circles tangent to both positive coordinate axes passing through $(9, 2)$.',
        steps: [
          'Tangent to both positive axes implies center $(r, r)$ with radius $r > 0$.',
          'Plug $(9, 2)$ into $(x-r)^2 + (y-r)^2 = r^2$: $(9-r)^2 + (2-r)^2 = r^2$.',
          'Expand: $81 - 18r + r^2 + 4 - 4r + r^2 = r^2 \\implies r^2 - 22r + 85 = 0$.',
          'Factor: $(r - 5)(r - 17) = 0 \\implies r = 5$ or $r = 17$.',
        ],
        finalAnswer: '$(x-5)^2+(y-5)^2=25$ and $(x-17)^2+(y-17)^2=289$',
      },
    ],
    pitfalls: [
      {
        title: 'Only Finding One Radius When Tangent to Both Axes',
        sourceRef: 'Lab 8 · Q14',
        explanation:
          'Both a smaller circle ($r=5$, hitting $(9,2)$ on the right-lower side) and a larger circle ($r=17$, enveloping $(9,2)$ near its bottom-left) satisfy $(9-r)^2+(2-r)^2=r^2$.',
      },
      {
        title: 'Comparing $d^2$ Against $r$ Instead of $r^2$',
        sourceRef: 'Lab 8 · Q4 & Q7',
        explanation:
          'When testing $(x-4)^2+(y-2)^2$ against radius $8$, compare against $r^2 = 64$, not $8$.',
      },
    ],
    problemCounts: { easy: 5, medium: 6, challenging: 4 },
  },
  {
    id: 'lab-09',
    order: 9,
    sheetLabel: 'Lab Sheet 9 · Set Theory',
    pdfHeaderTitle: 'Sets and Set Operations — LAB Sheet',
    title: 'Sets, Venn Diagrams & Set Operations',
    shortTitle: 'Set Theory',
    topicTag: 'Set Theory',
    overview:
      'Covers element vs subset distinction ($\\in$ vs $\\subseteq$), nested braces, empty vs singleton sets, two-set Venn cardinality, union/intersection/difference on real intervals, club/security reconstruction puzzles, subset sum counting, arithmetic-set intersection $A_8\\cap A_{12}$, and Russell’s paradox.',
    coreConcepts: [
      'Distinguishing membership ($\\in$) from inclusion ($\\subseteq$), especially in nested sets like $A = \\{2, \\{4,5\\}, 4\\}$.',
      'Recognizing why $\\{0\\}$ is non-empty while $\\emptyset$ and inconsistent conditions are empty.',
      'Reconstructing overlapping clubs or access logs from symmetric difference $(A\\cup B)-(A\\cap B)$ and set differences.',
      'Combining open/closed real-number intervals derived from inequalities via $\\cup, \\cap, -$, and complement.',
      'Understanding self-referential paradoxes (Barber / Russell’s paradox $R = \\{x \\mid x \\notin x\\}$).',
    ],
    keyFormulas: [
      {
        label: 'Two-Set Inclusion–Exclusion',
        expression: '|A \\cup B| = |A| + |B| - |A \\cap B|',
        notes: 'Used in Q7 (math/science students) and Q8 (Hindi/Bengali speakers).',
      },
      {
        label: 'Symmetric Difference',
        expression: 'A \\triangle B = (A \\cup B) - (A \\cap B) = (A - B) \\cup (B - A)',
        notes: 'Elements in exactly one of $A$ or $B$ (Security log puzzle Q11).',
      },
      {
        label: 'Multiple-Set Identities',
        expression: 'A_m \\cap A_n = A_{\\operatorname{lcm}(m,n)},\\qquad \\bigcup_{p \\in P} A_p = \\mathbb{N} \\setminus \\{1\\}',
        notes: 'Every integer $\\ge 2$ has at least one prime divisor (Q18).',
      },
    ],
    workedExamples: [
      {
        id: 'lab9-ex1',
        sourceRef: 'Lab 9 · Q11 (Medium)',
        title: 'Security Log Audit & Officer’s Error',
        difficulty: 'Medium',
        problem:
          'For $U = \\{1..8\\}$, $(A\\cup B)-(A\\cap B)=\\{1,2,5,7\\}$, $A-B=\\{1,5\\}$, $3\\in A$, $8\\in B$, $|A\\cap B|=2$, and $4\\notin A\\cup B$. Find $A, B, U-(A\\cup B)$ and audit an officer’s claim that $(A\\cup B)-(A\\cap B) = (A-B)\\cap(B-A)$.',
        steps: [
          'Symmetric difference minus $A-B$ leaves $B-A = \\{1,2,5,7\\} - \\{1,5\\} = \\{2, 7\\}$.',
          'Since $3 \\in A$ and $3 \\notin A-B$, we must have $3 \\in A\\cap B$. Similarly $8 \\in B$ and $8 \\notin B-A \\implies 8 \\in A\\cap B$.',
          'Because $|A\\cap B| = 2$, $A\\cap B = \\{3, 8\\}$. Thus $A = \\{1,3,5,8\\}$ and $B = \\{2,3,7,8\\}$.',
          'Remaining elements of $U$ give $U - (A\\cup B) = \\{4, 6\\}$.',
          'Officer error: $(A-B)\\cap(B-A)$ is always $\\emptyset$ (disjoint sets!). The true identity uses union: $(A-B) \\cup (B-A)$.',
        ],
        finalAnswer: '$A=\\{1,3,5,8\\}, B=\\{2,3,7,8\\}, (A\\cup B)^c=\\{4,6\\}$',
      },
      {
        id: 'lab9-ex2',
        sourceRef: 'Lab 9 · Q12 (Medium)',
        title: 'Interval Difference $D = \\mathbb{R} - (A \\cup B)$',
        difficulty: 'Medium',
        problem: 'If $A = \\{x \\in \\mathbb{R} : |x| < 1\\}$ and $B = \\{x \\in \\mathbb{R} : |x - 1| \\ge 1\\}$, find $D$ where $\\mathbb{R} - D = A \\cup B$.',
        steps: [
          'Solve $|x| < 1 \\implies A = (-1, 1)$.',
          'Solve $|x - 1| \\ge 1 \\implies x - 1 \\le -1$ or $x - 1 \\ge 1 \\implies B = (-\\infty, 0] \\cup [2, \\infty)$.',
          'Compute $A \\cup B = (-\\infty, 1) \\cup [2, \\infty)$.',
          'Since $D = \\mathbb{R} - (A \\cup B)$, take the complement: $D = [1, 2)$.',
        ],
        finalAnswer: '$D = [1, 2)$',
      },
      {
        id: 'lab9-ex3',
        sourceRef: 'Lab 9 · Q17 (Challenging)',
        title: 'Distinct Sums of 90-Element Subsets',
        difficulty: 'Challenging',
        problem: 'How many distinct values can the sum of elements of a 90-element subset of $\\{1, 2, \\dots, 100\\}$ take?',
        steps: [
          'Minimum sum comes from picking $1 + 2 + \\dots + 90 = \\frac{90\\cdot 91}{2} = 4095$.',
          'Maximum sum comes from picking $11 + 12 + \\dots + 100 = 5050 - \\frac{10\\cdot 11}{2} = 4995$.',
          'Swapping one element up by $+1$ steps continuously through every integer between $4095$ and $4995$.',
          'Count of possible sums: $4995 - 4095 + 1 = 901$.',
        ],
        finalAnswer: '$901$ distinct sums',
      },
    ],
    pitfalls: [
      {
        title: 'Confusing $\\{4,5\\} \\in A$ with $\\{4,5\\} \\subseteq A$',
        sourceRef: 'Lab 9 · Q4',
        explanation:
          'In $A = \\{2, \\{4,5\\}, 4\\}$, the nested bracketed object $\\{4,5\\}$ is an element ($\\in A$), whereas $5 \\notin A$, so $\\{4,5\\} \\not\\subseteq A$. Instead, $\\{\\{4,5\\}\\} \\subseteq A$.',
      },
      {
        title: 'Misreading $B - (B - A)$',
        sourceRef: 'Lab 9 · Q6',
        explanation:
          '$B - (B - A)$ equals $A \\cap B$, which equals $A$ ONLY when $A \\subseteq B$—false in general (counterexample: $A = \\{1,2\\}, B = \\{2\\}$).',
      },
    ],
    problemCounts: { easy: 5, medium: 9, challenging: 6 },
  },
  {
    id: 'lab-10',
    order: 10,
    sheetLabel: 'Lab Sheet 10 · Relations & Functions',
    pdfHeaderTitle: 'Relation and Function — LAB Sheet',
    title: 'Relations, Functions & Equivalence',
    shortTitle: 'Relations & Functions',
    topicTag: 'Relations & Functions',
    overview:
      'Covers ordered-pair relations, domain/range, Vertical Line Test (VLT), relation vs function criteria, equivalence properties (Reflexive, Symmetric, Transitive), union/intersection of symmetric relations, function counting $|B|^{|A|}$ vs $2^{|A||B|}$, bijection repair, irrational-difference transitivity, and floor-inequality domains.',
    coreConcepts: [
      'A relation from $A$ to $B$ is a function iff every input in $A$ maps to a unique output in $B$ (no unused inputs, no split outputs; VLT on graphs).',
      'Checking Reflexive, Symmetric, and Transitive axioms across social graphs, height relations, cybersecurity logs, and real-number congruences.',
      'Proving closure of symmetric relations under intersection ($R\\cap S$) and union ($R\\cup S$).',
      'Counting total functions $|B|^{|A|}$ vs total relations $2^{|A|\\cdot|B|}$ between finite sets $A$ and $B$.',
      'Finding real domains with square roots, logs, and greatest-integer floor quadratics $\\lfloor x \\rfloor^2 - \\lfloor x \\rfloor - 6 > 0$.',
    ],
    keyFormulas: [
      {
        label: 'Counting Functions vs Relations ($A \\to B$)',
        expression: '\\#\\text{Functions} = |B|^{|A|},\\qquad \\#\\text{Relations} = 2^{|A|\\cdot|B|}',
        notes: 'For $|A|=2, |B|=6$: $6^2 = 36$ functions and $2^{12} = 4096$ relations (Q11).',
      },
      {
        label: 'Floor-Function Domain Breakdown',
        expression: '\\lfloor x\\rfloor \\le -2 \\iff x < -1;\\qquad \\lfloor x\\rfloor \\ge 3 \\iff x \\ge 3',
        notes: 'Gives domain $(-\\infty, -1) \\cup [3, \\infty)$ for $\\frac{1}{\\sqrt{\\lfloor x\\rfloor^2 - \\lfloor x\\rfloor - 6}}$ (Q15 iii).',
      },
      {
        label: 'Equivalence Relation Axioms',
        expression: '\\text{Reflexive } (aRa),\\quad \\text{Symmetric } (aRb\\Rightarrow bRa),\\quad \\text{Transitive } (aRb\\land bRc\\Rightarrow aRc)',
        notes: 'Divides sets into disjoint equivalence classes like Scout Camp mod 3 (Q9).',
      },
    ],
    workedExamples: [
      {
        id: 'lab10-ex1',
        sourceRef: 'Lab 10 · Q13 (Challenge)',
        title: 'Bijection Repair on Finite Function Machine',
        difficulty: 'Challenging',
        problem:
          'Given $A=\\{1,2,3,4\\}$, $B=\\{P,Q,R,S\\}$, with $f(1)=P, f(2)=Q, f(3)=Q$. (a) Can $f(4)$ make $f$ a bijection? (b) How many single-assignment repairs + choosing $f(4)$ make it a bijection? (c) Critique a student claiming every function $A \\to B$ with $|A|=|B|$ is a bijection.',
        steps: [
          'Part (a): No—$f(2)=f(3)=Q$ prevents $f$ from being one-to-one regardless of $f(4)$ (image size $\\le 3 < 4$).',
          'Part (b): Must change either $f(2)$ or $f(3)$ ($2$ choices) to either $R$ or $S$ ($2$ choices), leaving the last unused output uniquely forced for $f(4)$. Total $= 2 \\times 2 \\times 1 = 4$ repaired mappings.',
          'Part (c): The student claim is FALSE (e.g., constant map $f(x)=P$ has $|A|=|B|=4$ yet is neither injective nor surjective). Injectivity + $|A|=|B|$ (finite) implies bijection, not equality alone.',
        ],
        finalAnswer: '(a) No  |  (b) $4$ ways  |  (c) Claim is False',
      },
      {
        id: 'lab10-ex2',
        sourceRef: 'Lab 10 · Q14 (Challenge)',
        title: 'Is $a - b \\in \\{0\\} \\cup (\\mathbb{R}\\setminus\\mathbb{Q})$ Transitive?',
        difficulty: 'Challenging',
        problem:
          'On $\\mathbb{R}$, define $a R b \\iff a - b = 0$ or $a - b$ is irrational. Test Reflexivity, Symmetry, and Transitivity.',
        steps: [
          'Reflexive: $a - a = 0 \\implies aRa$ holds.',
          'Symmetric: if $a - b = 0$, $b - a = 0$; if $a - b$ is irrational, $-(a-b) = b-a$ is irrational.',
          'Transitive: FAILS! Counterexample: $0 R \\sqrt{2}$ (diff $-\\sqrt{2}$ irrational) and $\\sqrt{2} R 1$ (diff $\\sqrt{2}-1$ irrational), yet $0 - 1 = -1$ is rational and non-zero, so $0 \\not R 1$.',
        ],
        finalAnswer: 'Reflexive & Symmetric, NOT Transitive',
      },
      {
        id: 'lab10-ex3',
        sourceRef: 'Lab 10 · Q15(iii) (Challenge)',
        title: 'Domain with Greatest Integer Floor Inside Square Root',
        difficulty: 'Challenging',
        problem: 'Find the domain of $h(x) = \\frac{1}{\\sqrt{\\lfloor x\\rfloor^2 - \\lfloor x\\rfloor - 6}}$.',
        steps: [
          'Require denominator radicand strictly positive: $(\\lfloor x\\rfloor - 3)(\\lfloor x\\rfloor + 2) > 0$.',
          'Since $\\lfloor x\\rfloor$ is an integer, strict positivity forbids equality with $0$ (avoiding division by zero at $\\lfloor x\\rfloor = -2$ and $\\lfloor x\\rfloor = 3$).',
          'Thus $\\lfloor x\\rfloor \\le -3$ ($x < -2$) OR $\\lfloor x\\rfloor \\ge 4$ ($x \\ge 4$).',
        ],
        finalAnswer: '$(-\\infty, -2) \\cup [4, \\infty)$',
      },
    ],
    pitfalls: [
      {
        title: 'Strict Inequality for $\\lfloor x \\rfloor$ in Denominators',
        sourceRef: 'Lab 10 · Q15(iii)',
        explanation:
          'At $\\lfloor x \\rfloor = -2$ or $3$, $\\lfloor x \\rfloor^2 - \\lfloor x \\rfloor - 6 = 0$, causing division by zero in $\\frac{1}{\\sqrt{\\dots}}$. Only $\\lfloor x \\rfloor \\le -3$ ($x < -2$) and $\\lfloor x \\rfloor \\ge 4$ ($x \\ge 4$) keep it strictly positive!',
      },
      {
        title: 'Counting Functions vs Relations Backwards',
        sourceRef: 'Lab 10 · Q11',
        explanation:
          'Functions from $A$ to $B$ give $|B|$ choices for each of $|A|$ inputs: $|B|^{|A|}$, NOT $|A|^{|B|}$. Relations are arbitrary subsets of $A \\times B$: $2^{|A||B|}$.',
      },
    ],
    problemCounts: { easy: 7, medium: 5, challenging: 3 },
  },
  {
    id: 'lab-11',
    order: 11,
    sheetLabel: 'Graph Sketching 1',
    pdfHeaderTitle: 'Graph Sketching — Lab Sheet',
    title: 'Function Families, Piecewise & Absolute Graphs',
    shortTitle: 'Graph Sketching 1',
    topicTag: 'Graphing',
    overview:
      'Covers identifying functions via Vertical Line Test, comparing higher-degree power curves $x^{2k}$ vs $x^{2k+1}$, exponential growth vs decay bases $b^x$ and reflection duality $e^x \\leftrightarrow \\ln x$, piecewise linear brackets (utility billing, data plans, AI training curves, hurdle races), and absolute-value reflections $|x^2+x-6|$.',
    coreConcepts: [
      'Even power functions $x^2, x^4, x^6$ flatten inside $(-1,1)$ and shoot up faster outside, while odd powers $x^3, x^5$ preserve sign.',
      'Exponential curve pairs $b^x$ and $(1/b)^x$ reflect across the $y$-axis; $y=e^x$ and $y=\\ln x$ reflect across $y=x$.',
      'Evaluating & graphing multi-tier piecewise functions (utility tiers, data overage fees, $|x|+x$, $x/|x|$ signum).',
      'Graphing $|f(x)|$ by keeping $f(x)\\ge 0$ unchanged and reflecting negative intervals upward across the $x$-axis.',
      'Reading qualitative kinematics and reservoir storage profiles from distance-time and level-time curves.',
    ],
    keyFormulas: [
      {
        label: 'Signum & Absolute-Sum Forms',
        expression: '\\operatorname{sgn}(x) = \\frac{x}{|x|} = \\begin{cases} 1, & x > 0 \\\\ -1, & x < 0 \\end{cases},\\qquad |x| + x = \\begin{cases} 2x, & x \\ge 0 \\\\ 0, & x < 0 \\end{cases}',
        notes: 'Range of $x/|x|$ is $\\{-1, 1\\}$ on domain $\\mathbb{R}\\setminus\\{0\\}$ (Q7, Q8).',
      },
      {
        label: 'Tiered Utility Cost Piecewise Function',
        expression: 'C(x) = \\begin{cases} 6 + 0.10x, & 0 \\le x \\le 300 \\\\ 36 + 0.06(x-300), & x > 300 \\end{cases}',
        notes: 'Continuous transition at $x = 300\\text{ kWh}$ where $C(300) = \\$36$ (Q9).',
      },
      {
        label: 'Absolute Reflection of Quadratic',
        expression: '|x^2 + x - 6| = |(x+3)(x-2)|',
        notes: 'Arc on $(-3, 2)$ flips above the $x$-axis creating sharp corners ($x$-intercepts) at $x = -3$ and $x = 2$ (Q12).',
      },
    ],
    workedExamples: [
      {
        id: 'lab11-ex1',
        sourceRef: 'Graph Sketching 1 · Q8 (Medium)',
        title: 'Domain, Range & Graph of $h(x) = x/|x|$',
        difficulty: 'Medium',
        problem: 'Analyze the domain, range, and graph of $h(x) = \\frac{x}{|x|}$.',
        steps: [
          'Division by $|x| = 0$ is undefined at $x = 0$, so domain is $\\mathbb{R} \\setminus \\{0\\}$.',
          'For $x > 0$, $|x| = x \\implies h(x) = \\frac{x}{x} = 1$.',
          'For $x < 0$, $|x| = -x \\implies h(x) = \\frac{x}{-x} = -1$.',
          'Graph consists of two horizontal rays with open circles at $(0, 1)$ and $(0, -1)$.',
        ],
        finalAnswer: 'Domain $\\mathbb{R}\\setminus\\{0\\}$, Range $\\{-1, 1\\}$',
      },
      {
        id: 'lab11-ex2',
        sourceRef: 'Graph Sketching 1 · Q11 (Hard)',
        title: 'Recovering a Piecewise Formula from Its Graph',
        difficulty: 'Challenging',
        problem: 'Write the piecewise rule for a graph equal to $-1$ for $x < -1$, diagonal $y=x$ on $[-1, 2]$, and flat $2$ for $x > 2$.',
        steps: [
          'Left ray ($x < -1$) is constant at height $y = -1$.',
          'Middle segment joins $(-1, -1)$ to $(2, 2)$ with slope $1$, hence $y = x$ for $-1 \\le x \\le 2$.',
          'Right ray ($x > 2$) stays constant at $y = 2$.',
        ],
        finalAnswer: '$f(x) = -1\\;(x<-1),\\; x\\;(-1\\le x\\le 2),\\; 2\\;(x>2)$',
      },
      {
        id: 'lab11-ex3',
        sourceRef: 'Graph Sketching 1 · Q12 (Hard)',
        title: 'Sketching $y = |x^2 + x - 6|$',
        difficulty: 'Challenging',
        problem: 'Determine intercepts, vertex reflection, and monotonicity for $y = |x^2 + x - 6|$.',
        steps: [
          'Factor inside: $x^2 + x - 6 = (x + 3)(x - 2)$, giving roots at $x = -3$ and $x = 2$.',
          'Un-reflected parabola vertex at $x = -\\frac{1}{2}$ has height $(-0.5)^2 - 0.5 - 6 = -6.25$.',
          'Taking absolute value flips $(-3, 2)$ upward, turning vertex $(-0.5, -6.25)$ into local maximum $(-0.5, 6.25)$ with sharp corners at $x = -3$ and $x = 2$.',
        ],
        finalAnswer: 'Roots $-3, 2$; flipped peak $(-0.5, 6.25)$',
      },
    ],
    pitfalls: [
      {
        title: 'Closing the Endpoint Circles on $x/|x|$',
        sourceRef: 'Graph Sketching 1 · Q8',
        explanation:
          'At $x = 0$, $0/|0|$ is undefined, so $(0, 1)$ and $(0, -1)$ MUST be hollow/open circles, never solid dots.',
      },
      {
        title: 'Forgetting Continuity Offset in Tiered Billing',
        sourceRef: 'Graph Sketching 1 · Q9 & Q10',
        explanation:
          'For consumption $x > 300\\text{ kWh}$, only the excess $(x - 300)$ is billed at $\\$0.06$, added to the base $\\$36$ for the first $300\\text{ kWh}$.',
      },
    ],
    problemCounts: { easy: 4, medium: 4, challenging: 7 },
  },
  {
    id: 'lab-12',
    order: 12,
    sheetLabel: 'Graph Sketching 2',
    pdfHeaderTitle: 'Transformations of Functions — Problem Set',
    title: 'Function Transformations & Composition',
    shortTitle: 'Transformations',
    topicTag: 'Graphing',
    overview:
      'Covers vertical and horizontal shifts, reflections, non-rigid stretches/compressions, diagnosing the classic $f(x+2)$ left-shift misconception, rational asymptote shifts $2/(x-3)$, non-commutativity of horizontal scaling + shifting $f((x-3)/2)$ vs $f(x/2-3)$, and multi-step composite transformations $h(x) = 7 - 3f(3-x)$.',
    coreConcepts: [
      'Vertical changes $a f(x) + k$ follow sign intuition; horizontal changes $f(b(x-h))$ operate in reverse order on $x$.',
      'Debunking the $f(x+2)$ right-shift misconception using input-output table correspondence ($x=-2 \\mapsto f(0)$).',
      'Tracking how transformations move domain/range, zeros, and vertical/horizontal asymptotes (e.g., $2/(x-3)$ VA $x=3$, HA $y=0$).',
      'Resolving scaling-vs-shifting order: $f\\!\\left(\\frac{x}{2} - 3\\right) = f\\!\\left(\\frac{x - 6}{2}\\right)$ shifts $(1,4)$ to $(8,4)$, whereas $f\\!\\left(\\frac{x-3}{2}\\right)$ sends it to $(5,4)$.',
      'Point-mapping method $(u, v) \\mapsto \\left(3 - u, 7 - 3v\\right)$ for combined reflection, stretch, and shift $h(x) = 7 - 3f(3-x)$.',
    ],
    keyFormulas: [
      {
        label: 'General Transformation Map',
        expression: 'g(x) = a f\\big(b(x - h)\\big) + k \\implies (u, v) \\mapsto \\left(\\frac{u}{b} + h,\\; a v + k\\right)',
        notes: 'Divide/shift $x$ inversely, scale/shift $y$ directly (Q8, Q11, Q15).',
      },
      {
        label: 'Order Sensitivity of Horizontal Operations',
        expression: 'f\\!\\left(\\frac{x-3}{2}\\right): x = 2u + 3 \\qquad\\text{vs}\\qquad f\\!\\left(\\frac{x}{2}-3\\right): x = 2(u+3) = 2u + 6',
        notes: 'Factoring $b$ out immediately reveals the true horizontal shift (Q14).',
      },
      {
        label: 'Composite Reflection & Stretch Example',
        expression: 'h(x) = 7 - 3f(3-x) \\implies (u,v) \\mapsto (3-u,\\; 7-3v)',
        notes: 'For domain $[-2,6]$ and range $[-1,4]$, $h$ has domain $[-3,5]$ and range $[-5,10]$ (Q15).',
      },
    ],
    workedExamples: [
      {
        id: 'lab12-ex1',
        sourceRef: 'Graph Sketching 2 · Q5 (Easy)',
        title: 'Correcting the $f(x+2)$ Shift Misconception',
        difficulty: 'Easy',
        problem: 'A classmate thinks $y = f(x + 2)$ shifts $y = f(x)$ 2 units right because of the $+2$. Explain why it shifts 2 units LEFT.',
        steps: [
          'For $g(x) = f(x + 2)$ to output the same height $f(u)$, we need input $x + 2 = u \\implies x = u - 2$.',
          'For example, $f(0)$ appears at $x = -2$ since $g(-2) = f(0)$; $f(2)$ appears at $x = 0$ since $g(0) = f(2)$.',
          'Every $x$-coordinate decreases by $2$, shifting the entire graph $2$ units to the LEFT.',
        ],
        finalAnswer: 'Shifts $2$ units LEFT ($x \\mapsto x - 2$)',
      },
      {
        id: 'lab12-ex2',
        sourceRef: 'Graph Sketching 2 · Q14 (Hard)',
        title: 'Why $f((x-3)/2)$ Differs from $f(x/2 - 3)$',
        difficulty: 'Challenging',
        problem: 'Starting from $(1, 4)$ on $y = f(x)$, find the image point on $f\\!\\left(\\frac{x-3}{2}\\right)$ vs $f\\!\\left(\\frac{x}{2}-3\\right)$.',
        steps: [
          'Require inner argument to match $1$: for $f\\!\\left(\\frac{x-3}{2}\\right)$, set $\\frac{x-3}{2} = 1 \\implies x - 3 = 2 \\implies x = 5$, giving $(5, 4)$ (stretch $\\times 2$, then right $3$).',
          'For $f\\!\\left(\\frac{x}{2} - 3\\right)$, rewrite as $f\\!\\left(\\frac{x-6}{2}\\right)$ and set $\\frac{x}{2} - 3 = 1 \\implies \\frac{x}{2} = 4 \\implies x = 8$, giving $(8, 4)$ (right $3$, then stretch $\\times 2$).',
        ],
        finalAnswer: '$f((x-3)/2) \\to (5,4)$; $f(x/2-3) \\to (8,4)$',
      },
      {
        id: 'lab12-ex3',
        sourceRef: 'Graph Sketching 2 · Q15 (Hard)',
        title: 'Domain & Range of $h(x) = 7 - 3f(3-x)$',
        difficulty: 'Challenging',
        problem:
          'Given $f$ has domain $[-2, 6]$, range $[-1, 4]$, and zeros at $-1, 2, 5$, find the domain and range of $h(x) = 7 - 3f(3-x)$.',
        steps: [
          'Input $3 - x$ must lie in $[-2, 6]$: $-2 \\le 3 - x \\le 6 \\implies -5 \\le -x \\le 3 \\implies -3 \\le x \\le 5$.',
          'Range: $-1 \\le f(3-x) \\le 4$. Multiply by $-3$ (flip inequality): $-12 \\le -3f(3-x) \\le 3$.',
          'Add $7$: $-5 \\le h(x) \\le 10$ (at $f = 4$, $h = 7 - 12 = -5$; at $f = -1$, $h = 7 + 3 = 10$).',
        ],
        finalAnswer: 'Domain $[-3, 5]$, Range $[-5, 10]$',
      },
    ],
    pitfalls: [
      {
        title: 'Multiplying Negative Sign Without Flipping Endpoints',
        sourceRef: 'Graph Sketching 2 · Q15',
        explanation:
          'When transforming range $[-1, 4]$ via $7 - 3v$, minimum $v=-1$ becomes maximum $7-3(-1)=10$, and maximum $v=4$ becomes minimum $7-3(4)=-5$, giving $[-5, 10]$.',
      },
      {
        title: 'Translating Before Factoring Horizontal Scale',
        sourceRef: 'Graph Sketching 2 · Q14',
        explanation:
          'In $f(x/2 - 3)$, the shift inside the unfactored form is NOT $3$ units right—factoring out $1/2$ shows $f\\big(\\frac{1}{2}(x-6)\\big)$, a shift of $6$ units right.',
      },
    ],
    problemCounts: { easy: 5, medium: 6, challenging: 5 },
  },
];
