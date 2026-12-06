import type { QuizQuestion } from '../types/maths';

export const QUESTIONS_PART_2: QuizQuestion[] = [
  // ================= LAB 7 (Lines) =================
  {
    id: 'q-7-1',
    labId: 'lab-07',
    type: 'numeric',
    difficulty: 'Easy',
    sourceRef: 'Lab 7 (Lines) · Q6',
    prompt:
      'A tank starts with $120\\text{ L}$ of water and fills at $18\\text{ L/min}$ ($V(t) = 120 + 18t$). After how many minutes does the tank reach $480\\text{ L}$?',
    correctAnswer: '20',
    numericValue: 20,
    numericTolerance: 0.001,
    unitLabel: 'minutes',
    hint: 'Solve $120 + 18t = 480$.',
    solutionSteps: [
      'Set $V(t) = 480$: $120 + 18t = 480$.',
      'Subtract $120$: $18t = 360 \\implies t = 20\\text{ minutes}$.',
    ],
  },
  {
    id: 'q-7-2',
    labId: 'lab-07',
    type: 'mcq',
    difficulty: 'Easy',
    sourceRef: 'Lab 7 (Lines) · Q5',
    prompt:
      'Ria’s wizard at $(5, 4)$ has an attack radius of $6\\text{ m}$. Minions stand at $A(8, 7)$, $B(1, -1)$, and $C(9, 0)$. Which minions are in range, and which is closest?',
    options: [
      'Only $A$ and $C$ are in range; $A$ is closest ($3\\sqrt{2} \\approx 4.24\\text{ m}$).',
      'All three ($A, B, C$) are in range; $B$ is closest.',
      'Only $A$ is in range.',
      'Only $B$ and $C$ are in range; $C$ is closest.',
    ],
    correctAnswer:
      'Only $A$ and $C$ are in range; $A$ is closest ($3\\sqrt{2} \\approx 4.24\\text{ m}$).',
    hint: 'Compare squared distance $(x-5)^2 + (y-4)^2$ against $6^2 = 36$.',
    solutionSteps: [
      '$d^2(W, A) = (8-5)^2 + (7-4)^2 = 9 + 9 = 18 < 36$ ($d = 3\\sqrt{2} \\approx 4.24\\text{ m}$).',
      '$d^2(W, B) = (1-5)^2 + (-1-4)^2 = 16 + 25 = 41 > 36$ (out of range).',
      '$d^2(W, C) = (9-5)^2 + (0-4)^2 = 16 + 16 = 32 < 36$ ($d = 4\\sqrt{2} \\approx 5.66\\text{ m}$).',
      'Only $A$ and $C$ are reachable, with $A$ closest.',
    ],
  },
  {
    id: 'q-7-3',
    labId: 'lab-07',
    type: 'numeric',
    difficulty: 'Challenging',
    sourceRef: 'Lab 7 (Lines) · Q12',
    prompt:
      'A line of slope $6$ cuts the unit square with corners $(0,0),(1,0),(1,1),(0,1)$ into two congruent shapes. Find its $y$-intercept (as a decimal or fraction).',
    correctAnswer: '-2.5',
    acceptedAnswers: ['-2.5', '-5/2'],
    numericValue: -2.5,
    numericTolerance: 0.001,
    hint: 'A line bisecting a square into congruent halves must pass through its center $(0.5, 0.5)$.',
    solutionSteps: [
      'By symmetry, any bisecting line passes through center $\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$.',
      'Equation: $y - \\frac{1}{2} = 6\\left(x - \\frac{1}{2}\\right) = 6x - 3$.',
      'At $x = 0$: $y = -3 + 0.5 = -2.5$ ($-\\frac{5}{2}$).',
    ],
  },
  {
    id: 'q-7-4',
    labId: 'lab-07',
    type: 'numeric',
    difficulty: 'Challenging',
    sourceRef: 'Lab 7 (Lines) · Q13',
    prompt:
      'When the line $x + 3y + 11 = 0$ is reflected across the $x$-axis, its new equation is $y = mx + b$. Compute $m + b$.',
    correctAnswer: '4',
    numericValue: 4,
    numericTolerance: 0.001,
    hint: 'Reflection across the $x$-axis replaces $y$ with $-y$.',
    solutionSteps: [
      'Substitute $y \\mapsto -y$: $x + 3(-y) + 11 = 0 \\implies 3y = x + 11$.',
      'In slope-intercept form: $y = \\frac{1}{3}x + \\frac{11}{3}$, so $m = \\frac{1}{3}$ and $b = \\frac{11}{3}$.',
      'Sum: $m + b = \\frac{1}{3} + \\frac{11}{3} = 4$.',
    ],
  },
  {
    id: 'q-7-5',
    labId: 'lab-07',
    type: 'error-spot',
    difficulty: 'Challenging',
    sourceRef: 'Lab 7 (Lines) · Q15',
    prompt:
      'To find all points on $3x + 5y = 15$ equidistant from both coordinate axes, a student sets $y = x$ and reports ONLY $\\left(\\frac{15}{8}, \\frac{15}{8}\\right)$. What did the student overlook?',
    options: [
      'Equidistance requires $|x| = |y|$, so the $y = -x$ branch also gives a second valid point $\\left(-\\frac{15}{2}, \\frac{15}{2}\\right)$.',
      'The student should have solved $3x + 5x = 0$ instead.',
      'Points on the axes themselves ($x=0$ or $y=0$) are equidistant from both axes.',
      'Nothing was missed; distance equality implies $x$ and $y$ have the same sign.',
    ],
    correctAnswer:
      'Equidistance requires $|x| = |y|$, so the $y = -x$ branch also gives a second valid point $\\left(-\\frac{15}{2}, \\frac{15}{2}\\right)$.',
    hint: 'Distance from $(x, y)$ to the $y$-axis is $|x|$, and to the $x$-axis is $|y|$.',
    solutionSteps: [
      'Equidistant from both axes means $|x| = |y|$, i.e. $y = x$ OR $y = -x$.',
      'While $y = x$ yields $\\left(\\frac{15}{8}, \\frac{15}{8}\\right)$, substituting $y = -x$ gives $3x - 5x = 15 \\implies x = -\\frac{15}{2}, y = \\frac{15}{2}$.',
    ],
  },

  // ================= LAB 8 (Circles) =================
  {
    id: 'q-8-1',
    labId: 'lab-08',
    type: 'numeric',
    difficulty: 'Easy',
    sourceRef: 'Lab 8 (Circles) · Q5(e)',
    prompt:
      'A circle with radius $4$ has its center on the $y$-axis at $(0, k)$ and passes through $(4, 3)$. Find $k$.',
    correctAnswer: '3',
    numericValue: 3,
    numericTolerance: 0.001,
    hint: 'Substitute $(4, 3)$ into $(x - 0)^2 + (y - k)^2 = 4^2$.',
    solutionSteps: [
      'Plug $(4, 3)$ into $x^2 + (y - k)^2 = 16$: $16 + (3 - k)^2 = 16$.',
      'Therefore $(3 - k)^2 = 0 \\implies k = 3$.',
    ],
  },
  {
    id: 'q-8-2',
    labId: 'lab-08',
    type: 'mcq',
    difficulty: 'Medium',
    sourceRef: 'Lab 8 (Circles) · Q8',
    prompt:
      'Classify the line $14x - 48y + 49 = 0$ relative to the unit circle $x^2 + y^2 = 1$.',
    options: [
      'Secant line intersecting the circle at $2$ points ($d = 49/50 < 1$)',
      'Tangent line touching at $1$ point ($d = 1$)',
      'Disjoint line missing the circle ($d = 49/14 > 1$)',
      'Diameter passing through $(0, 0)$',
    ],
    correctAnswer:
      'Secant line intersecting the circle at $2$ points ($d = 49/50 < 1$)',
    hint: 'Compute distance $d$ from $(0,0)$ using $\\frac{|C|}{\\sqrt{A^2+B^2}}$, noting $14^2 + 48^2 = 50^2$.',
    solutionSteps: [
      'Distance from origin $(0,0)$: $d = \\frac{|14(0) - 48(0) + 49|}{\\sqrt{14^2 + (-48)^2}} = \\frac{49}{\\sqrt{196 + 2304}} = \\frac{49}{50}$.',
      'Since $d = 0.98 < r = 1$, the line crosses the circle at $2$ distinct points.',
    ],
  },
  {
    id: 'q-8-3',
    labId: 'lab-08',
    type: 'numeric',
    difficulty: 'Medium',
    sourceRef: 'Lab 8 (Circles) · Q10',
    prompt:
      'Radar at $S(10, 5)$ with range $12\\text{ km}$ monitors a jet flying along $y = x - 1$. Find the coordinate sum $x_0 + y_0$ of the closest point $(x_0, y_0)$ on the jet’s path to $S$.',
    correctAnswer: '15',
    numericValue: 15,
    numericTolerance: 0.001,
    hint: 'The closest point lies on the perpendicular line through $S(10, 5)$ with slope $-1$: $y - 5 = -(x - 10)$.',
    solutionSteps: [
      'Flight line $y = x - 1$ has slope $1$, so perpendicular through $(10, 5)$ has slope $-1$.',
      'Perpendicular equation: $y - 5 = -(x - 10) \\implies x + y = 15$ (closest point is $(8, 7)$).',
      'Directly, $x_0 + y_0 = 15$.',
    ],
  },
  {
    id: 'q-8-4',
    labId: 'lab-08',
    type: 'mcq',
    difficulty: 'Challenging',
    sourceRef: 'Lab 8 (Circles) · Q12',
    prompt:
      'A rock whirled along $x^2 + y^2 = 25$ breaks off at $P(4, 3)$ and flies along the tangent until hitting the wall $y = x + 12$. Where does it strike the wall?',
    options: [
      '$\\left(-\\frac{11}{7}, \\frac{73}{7}\\right)$',
      '$\\left(-\\frac{25}{7}, \\frac{59}{7}\\right)$',
      '$(-11, 1)$',
      '$(1, 13)$',
    ],
    correctAnswer: '$\\left(-\\frac{11}{7}, \\frac{73}{7}\\right)$',
    hint: 'The tangent to $x^2 + y^2 = 25$ at $(4, 3)$ is $4x + 3y = 25$. Intersect it with $y = x + 12$.',
    solutionSteps: [
      'Radius slope is $\\frac{3}{4}$, so tangent has slope $-\\frac{4}{3}$: $4x + 3y = 25$.',
      'Substitute $y = x + 12$: $4x + 3(x + 12) = 25 \\implies 7x = -11 \\implies x = -\\frac{11}{7}$.',
      'Then $y = -\\frac{11}{7} + 12 = \\frac{73}{7}$.',
    ],
  },
  {
    id: 'q-8-5',
    labId: 'lab-08',
    type: 'error-spot',
    difficulty: 'Challenging',
    sourceRef: 'Lab 8 (Circles) · Q14',
    prompt:
      'Finding all circles tangent to both positive coordinate axes passing through $(9, 2)$, a student sets up $(9-r)^2 + (2-r)^2 = r^2$ and writes "only $r = 5$ works because $(9,2)$ must lie to the right of $(r,r)$." Spot the error!',
    options: [
      '$(r-5)(r-17)=0$ gives TWO valid circles: $r=5$ and $r=17$ (since $(9,2)$ can lie below-left of $(17,17)$).',
      'Radius must equal $\\sqrt{9^2+2^2} = \\sqrt{85}$.',
      'Tangent to both axes forces center $(0, 0)$.',
      '$r=5$ fails because $(9-5)^2 + (2-5)^2 = 25 \\neq 5$.',
    ],
    correctAnswer:
      '$(r-5)(r-17)=0$ gives TWO valid circles: $r=5$ and $r=17$ (since $(9,2)$ can lie below-left of $(17,17)$).',
    hint: 'Solve $r^2 - 22r + 85 = 0$ completely and test both positive roots.',
    solutionSteps: [
      'Expanding $(9-r)^2 + (2-r)^2 = r^2$ yields $r^2 - 22r + 85 = 0 \\implies (r-5)(r-17) = 0$.',
      'For $r = 17$, $(9-17)^2 + (2-17)^2 = 64 + 225 = 289 = 17^2$ also satisfies tangency to both positive axes.',
    ],
  },

  // ================= LAB 9 (Set Theory) =================
  {
    id: 'q-9-1',
    labId: 'lab-09',
    type: 'mcq',
    difficulty: 'Easy',
    sourceRef: 'Lab 9 · Q4',
    prompt: 'For $A = \\{2, \\{4, 5\\}, 4\\}$, which statement is TRUE?',
    options: [
      '$\\{4, 5\\} \\in A$ and $\\{\\{4, 5\\}\\} \\subseteq A$',
      '$\\{4, 5\\} \\subseteq A$',
      '$5 \\in A$',
      '$\\{2, 5\\} \\subseteq A$',
    ],
    correctAnswer: '$\\{4, 5\\} \\in A$ and $\\{\\{4, 5\\}\\} \\subseteq A$',
    hint: 'Check what the three top-level elements of $A$ actually are: $2$, $\\{4, 5\\}$, and $4$.',
    solutionSteps: [
      'The elements of $A$ are $2$, $4$, and the set $\\{4, 5\\}$; the number $5$ itself is NOT an element of $A$.',
      'Hence $\\{4, 5\\} \\in A$ (as an element), and wrapping it once more yields subset $\\{\\{4, 5\\}\\} \\subseteq A$.',
    ],
  },
  {
    id: 'q-9-2',
    labId: 'lab-09',
    type: 'numeric',
    difficulty: 'Medium',
    sourceRef: 'Lab 9 · Q7',
    prompt:
      'In a group of $140$ students, $60$ study Mathematics, $45$ study Science, and $20$ study both. How many students study NEITHER Mathematics nor Science?',
    correctAnswer: '55',
    numericValue: 55,
    numericTolerance: 0.001,
    unitLabel: 'students',
    hint: 'Compute $|M \\cup S| = |M| + |S| - |M \\cap S|$, then subtract from $140$.',
    solutionSteps: [
      'Students taking at least one subject: $60 + 45 - 20 = 85$.',
      'Students taking neither: $140 - 85 = 55$.',
    ],
  },
  {
    id: 'q-9-3',
    labId: 'lab-09',
    type: 'numeric',
    difficulty: 'Challenging',
    sourceRef: 'Lab 9 · Q17',
    prompt:
      'Consider all $90$-element subsets of $\\{1, 2, 3, \\dots, 100\\}$. How many distinct values can the sum of their elements take?',
    correctAnswer: '901',
    numericValue: 901,
    numericTolerance: 0.001,
    unitLabel: 'values',
    hint: 'Find the minimum sum ($1+\\dots+90$) and maximum sum ($11+\\dots+100$). Every integer between them is achievable.',
    solutionSteps: [
      'Minimum sum $= \\sum_{k=1}^{90} k = \\frac{90 \\cdot 91}{2} = 4095$.',
      'Maximum sum $= \\sum_{k=11}^{100} k = 5050 - 55 = 4995$.',
      'Incrementing one element by $+1$ steps continuously through all integers in $[4095, 4995]$, giving $4995 - 4095 + 1 = 901$ sums.',
    ],
  },
  {
    id: 'q-9-4',
    labId: 'lab-09',
    type: 'mcq',
    difficulty: 'Medium',
    sourceRef: 'Lab 9 · Q12',
    prompt:
      'Let $A = \\{x \\in \\mathbb{R} : |x| < 1\\}$ and $B = \\{x \\in \\mathbb{R} : |x - 1| \\ge 1\\}$. Find $D$ where $\\mathbb{R} - D = A \\cup B$.',
    options: [
      '$[1, 2)$',
      '$(1, 2]$',
      '$[-1, 0]$',
      '$[1, 2]$',
    ],
    correctAnswer: '$[1, 2)$',
    hint: 'Write $A = (-1, 1)$ and $B = (-\\infty, 0] \\cup [2, \\infty)$, find $A \\cup B$, and take its complement in $\\mathbb{R}$.',
    solutionSteps: [
      '$A = (-1, 1)$ and $|x - 1| \\ge 1 \\implies x \\le 0$ or $x \\ge 2$, so $B = (-\\infty, 0] \\cup [2, \\infty)$.',
      'Thus $A \\cup B = (-\\infty, 1) \\cup [2, \\infty)$.',
      'Complement $D = \\mathbb{R} - (A \\cup B) = [1, 2)$.',
    ],
  },
  {
    id: 'q-9-5',
    labId: 'lab-09',
    type: 'error-spot',
    difficulty: 'Medium',
    sourceRef: 'Lab 9 · Q11',
    prompt:
      'While auditing logins across two systems $A$ and $B$, a security officer claims: "Users in exactly one system equals $(A \\cup B) - (A \\cap B) = (A - B) \\cap (B - A)$." Why does this formula fail?',
    options: [
      '$(A - B)$ and $(B - A)$ are disjoint, so their intersection is always $\\emptyset$; the right identity uses UNION $(A - B) \\cup (B - A)$.',
      '$(A \\cup B) - (A \\cap B)$ equals $U - (A \\cup B)$.',
      'Symmetric difference equals $A \\cap B$ instead.',
      'No error; intersection collects elements in either difference.',
    ],
    correctAnswer:
      '$(A - B)$ and $(B - A)$ are disjoint, so their intersection is always $\\emptyset$; the right identity uses UNION $(A - B) \\cup (B - A)$.',
    hint: 'Can any element lie simultaneously in $A - B$ (so not in $B$) and in $B - A$ (so in $B$)?',
    solutionSteps: [
      'If $x \\in A - B$ then $x \\notin B$, whereas $x \\in B - A$ requires $x \\in B$.',
      'Hence $(A - B) \\cap (B - A) = \\emptyset$ for ALL sets $A, B$.',
      'Symmetric difference $(A \\cup B) - (A \\cap B)$ equals $(A - B) \\cup (B - A)$.',
    ],
  },

  // ================= LAB 10 (Relations & Functions) =================
  {
    id: 'q-10-1',
    labId: 'lab-10',
    type: 'numeric',
    difficulty: 'Medium',
    sourceRef: 'Lab 10 · Q11(i)',
    prompt:
      'In a cybersecurity log, alert types $A = \\{\\text{Critical}, \\text{Vulnerability}\\}$ map to servers $B = \\{1, 2, 3, 4, 5, 6\\}$. How many distinct FUNCTIONS $A \\to B$ can be defined?',
    correctAnswer: '36',
    numericValue: 36,
    numericTolerance: 0.001,
    unitLabel: 'functions',
    hint: 'Each of the $|A| = 2$ alert types can independently pick any of the $|B| = 6$ servers.',
    solutionSteps: [
      'A function $f: A \\to B$ assigns one server in $B$ to `Critical` ($6$ choices) and one to `Vulnerability` ($6$ choices).',
      'Total functions $= |B|^{|A|} = 6^2 = 36$ (whereas total relations would be $2^{2\\times 6} = 4096$).',
    ],
  },
  {
    id: 'q-10-2',
    labId: 'lab-10',
    type: 'numeric',
    difficulty: 'Challenging',
    sourceRef: 'Lab 10 · Q13(b)',
    prompt:
      'For $A = \\{1,2,3,4\\}$ and $B = \\{P,Q,R,S\\}$ with $f(1)=P, f(2)=Q, f(3)=Q$, how many ways can you repair EXACTLY ONE of $\\{f(1),f(2),f(3)\\}$ and assign $f(4)$ so $f$ becomes a bijection?',
    correctAnswer: '4',
    numericValue: 4,
    numericTolerance: 0.001,
    unitLabel: 'ways',
    hint: 'You must alter either $f(2)$ or $f(3)$ ($2$ choices) to either $R$ or $S$ ($2$ choices), which forces $f(4)$.',
    solutionSteps: [
      'Inputs $2$ and $3$ collide at $Q$, so changing $f(1)$ cannot fix the collision; we must modify either $f(2)$ or $f(3)$ ($2$ choices).',
      'Reassign that input to one of the unused outputs $R$ or $S$ ($2$ choices).',
      'Then $f(4)$ must take the single remaining unused letter ($1$ choice). Total $= 2 \\times 2 \\times 1 = 4$.',
    ],
  },
  {
    id: 'q-10-3',
    labId: 'lab-10',
    type: 'mcq',
    difficulty: 'Challenging',
    sourceRef: 'Lab 10 · Q14',
    prompt:
      'On $\\mathbb{R}$, define $a R b \\iff a - b = 0$ or $a - b$ is irrational. Which properties hold?',
    options: [
      'Reflexive and Symmetric only (NOT Transitive)',
      'Reflexive, Symmetric, and Transitive (Equivalence relation)',
      'Symmetric and Transitive only',
      'Reflexive and Transitive only',
    ],
    correctAnswer: 'Reflexive and Symmetric only (NOT Transitive)',
    hint: 'Test transitivity using $0 \\,R\\, \\sqrt{2}$ and $\\sqrt{2} \\,R\\, 1$.',
    solutionSteps: [
      'Reflexive ($a-a=0$) and Symmetric (if $a-b$ is $0$ or irrational, so is $-(a-b)$) both hold.',
      'Transitivity fails: $0 - \\sqrt{2} = -\\sqrt{2}$ is irrational ($0 R \\sqrt{2}$) and $\\sqrt{2} - 1$ is irrational ($\\sqrt{2} R 1$), yet $0 - 1 = -1$ is non-zero rational, so $0 \\not R 1$.',
    ],
  },
  {
    id: 'q-10-4',
    labId: 'lab-10',
    type: 'mcq',
    difficulty: 'Challenging',
    sourceRef: 'Lab 10 · Q15(iii)',
    prompt:
      'Find the real domain of $h(x) = \\frac{1}{\\sqrt{\\lfloor x\\rfloor^2 - \\lfloor x\\rfloor - 6}}$.',
    options: [
      '$(-\\infty, -2) \\cup [4, \\infty)$',
      '$(-\\infty, -2] \\cup [3, \\infty)$',
      '$(-\\infty, -1) \\cup [3, \\infty)$',
      '$(-2, 3)$',
    ],
    correctAnswer: '$(-\\infty, -2) \\cup [4, \\infty)$',
    hint: 'Denominator requires $(\\lfloor x\\rfloor - 3)(\\lfloor x\\rfloor + 2) > 0$ strictly (never $0$).',
    solutionSteps: [
      'Require $\\lfloor x\\rfloor^2 - \\lfloor x\\rfloor - 6 = (\\lfloor x\\rfloor - 3)(\\lfloor x\\rfloor + 2) > 0$.',
      'Since $\\lfloor x\\rfloor \\in \\mathbb{Z}$ and equality gives division by zero, either $\\lfloor x\\rfloor \\le -3$ ($x < -2$) or $\\lfloor x\\rfloor \\ge 4$ ($x \\ge 4$).',
      'Domain is $(-\\infty, -2) \\cup [4, \\infty)$.',
    ],
  },
  {
    id: 'q-10-5',
    labId: 'lab-10',
    type: 'error-spot',
    difficulty: 'Challenging',
    sourceRef: 'Lab 10 · Q13(c)',
    prompt:
      'A student claims: "Whenever finite sets $A$ and $B$ satisfy $|A| = |B|$, any function $f: A \\to B$ is automatically a bijection." Which critique is accurate?',
    options: [
      'False: equal size alone allows two inputs to map to the same output (e.g., constant $f(x) = P$); injectivity is still required.',
      'True: by Pigeonhole Principle every function between equal finite sets is bijective.',
      'False: a bijection actually requires $|A| > |B|$.',
      'True, provided $f$ is not constant.',
    ],
    correctAnswer:
      'False: equal size alone allows two inputs to map to the same output (e.g., constant $f(x) = P$); injectivity is still required.',
    hint: 'Check $f(x) = P$ for all $x \\in \\{1,2,3,4\\} \\to \\{P,Q,R,S\\}$.',
    solutionSteps: [
      'Between finite sets with $|A| = |B|$, a function is a bijection IF AND ONLY IF it is injective (or surjective).',
      'Arbitrary functions like $f(1)=P, f(2)=Q, f(3)=Q, f(4)=R$ have $|A|=|B|=4$ yet are neither injective nor surjective.',
    ],
  },

  // ================= LAB 11 (Graph Sketching 1) =================
  {
    id: 'q-11-1',
    labId: 'lab-11',
    type: 'mcq',
    difficulty: 'Easy',
    sourceRef: 'Graph Sketching 1 · Q4',
    prompt:
      'Across which line do the graphs of $y = e^x$ and $y = \\ln x$ reflect into each other?',
    options: ['$y = x$', '$y = -x$', 'The $x$-axis ($y = 0$)', 'The $y$-axis ($x = 0$)'],
    correctAnswer: '$y = x$',
    hint: '$e^x$ and $\\ln x$ are inverse functions, swapping input $x$ and output $y$.',
    solutionSteps: [
      'Inverse functions swap $(a, b)$ on $y = e^x$ to $(b, a)$ on $y = \\ln x$.',
      'Swapping $x$ and $y$ reflects the curve across the line $y = x$.',
    ],
  },
  {
    id: 'q-11-2',
    labId: 'lab-11',
    type: 'mcq',
    difficulty: 'Medium',
    sourceRef: 'Graph Sketching 1 · Q8',
    prompt: 'What are the domain and range of $h(x) = \\frac{x}{|x|}$?',
    options: [
      'Domain: $\\mathbb{R} \\setminus \\{0\\}$, Range: $\\{-1, 1\\}$',
      'Domain: $\\mathbb{R}$, Range: $[-1, 1]$',
      'Domain: $\\mathbb{R} \\setminus \\{0\\}$, Range: $[-1, 1]$',
      'Domain: $(0, \\infty)$, Range: $\\{1\\}$',
    ],
    correctAnswer: 'Domain: $\\mathbb{R} \\setminus \\{0\\}$, Range: $\\{-1, 1\\}$',
    hint: 'Division by $|0|$ is undefined; check $x > 0$ and $x < 0$ separately.',
    solutionSteps: [
      '$|x| = 0$ at $x = 0$, so domain excludes $0$: $\\mathbb{R} \\setminus \\{0\\}$.',
      'For $x > 0$, $x/|x| = 1$; for $x < 0$, $x/|x| = -1$, so range is purely $\\{-1, 1\\}$.',
    ],
  },
  {
    id: 'q-11-3',
    labId: 'lab-11',
    type: 'numeric',
    difficulty: 'Challenging',
    sourceRef: 'Graph Sketching 1 · Q9',
    prompt:
      'A utility charges $C(x) = 6 + 0.10x$ for $0 \\le x \\le 300\\text{ kWh}$ and $36 + 0.06(x - 300)$ for $x > 300\\text{ kWh}$. Find the bill $C(450)$ for $450\\text{ kWh}$.',
    correctAnswer: '45',
    numericValue: 45,
    numericTolerance: 0.001,
    hint: 'Use the second branch $x > 300$: $36 + 0.06(450 - 300)$.',
    solutionSteps: [
      'Since $450 > 300$, apply $C(x) = 36 + 0.06(x - 300)$.',
      'Compute $36 + 0.06(150) = 36 + 9 = 45$.',
    ],
  },
  {
    id: 'q-11-4',
    labId: 'lab-11',
    type: 'numeric',
    difficulty: 'Challenging',
    sourceRef: 'Graph Sketching 1 · Q12',
    prompt:
      'When $y = |x^2 + x - 6|$ reflects its negative trough on $(-3, 2)$ above the $x$-axis, what is the local maximum $y$-value attained at $x = -0.5$?',
    correctAnswer: '6.25',
    acceptedAnswers: ['6.25', '25/4'],
    numericValue: 6.25,
    numericTolerance: 0.001,
    hint: 'Evaluate $|(-0.5)^2 + (-0.5) - 6|$.',
    solutionSteps: [
      'Vertex of $x^2 + x - 6$ lies at $x = -\\frac{1}{2} = -0.5$.',
      'Un-reflected value is $0.25 - 0.5 - 6 = -6.25$.',
      'Absolute value reflects this trough to local maximum $+6.25$ ($\\frac{25}{4}$).',
    ],
  },
  {
    id: 'q-11-5',
    labId: 'lab-11',
    type: 'error-spot',
    difficulty: 'Challenging',
    sourceRef: 'Graph Sketching 1 · Q10',
    prompt:
      'A mobile plan costs $200$ for $0..2\\text{ GB}$, $+80\\text{ per GB}$ for $2..5\\text{ GB}$, and $+120\\text{ per GB}$ above $5\\text{ GB}$ (up to $8\\text{ GB}$). For $7\\text{ GB}$, a student calculates $200 + 7(120) = 1040$. What is the error and true cost?',
    options: [
      'Bracket pricing charges $80/\\text{GB}$ on $(2,5]$ and $120/\\text{GB}$ ONLY above $5\\text{ GB}$: $200 + 3(80) + 2(120) = 680$.',
      'Only the excess above $2\\text{ GB}$ counts at $120/\\text{GB}$: $200 + 5(120) = 800$.',
      'All $7\\text{ GB}$ are billed at $120/\\text{GB}$: $840$.',
      'The base $200$ already includes the first $5\\text{ GB}$, giving $200 + 2(120) = 440$.',
    ],
    correctAnswer:
      'Bracket pricing charges $80/\\text{GB}$ on $(2,5]$ and $120/\\text{GB}$ ONLY above $5\\text{ GB}$: $200 + 3(80) + 2(120) = 680$.',
    hint: 'Check the piecewise rule at $x = 5\\text{ GB}$ ($440$) plus $2\\text{ GB}$ in the final tier.',
    solutionSteps: [
      'First $2\\text{ GB}$: flat $200$.',
      'Next $3\\text{ GB}$ ($2 < x \\le 5$): $3 \\times 80 = 240$ (reaching $440$ at $x = 5$).',
      'Final $2\\text{ GB}$ ($5 < x \\le 7$): $2 \\times 120 = 240$, totaling $440 + 240 = 680$.',
    ],
  },

  // ================= LAB 12 (Graph Sketching 2) =================
  {
    id: 'q-12-1',
    labId: 'lab-12',
    type: 'mcq',
    difficulty: 'Medium',
    sourceRef: 'Graph Sketching 2 · Q8',
    prompt:
      'How does $g(x) = \\frac{2}{x - 3}$ transform $y = \\frac{1}{x}$, and what are its asymptotes?',
    options: [
      'Shift right $3$, vertical stretch by $2$; VA $x = 3$, HA $y = 0$.',
      'Shift left $3$, vertical stretch by $2$; VA $x = -3$, HA $y = 2$.',
      'Shift right $3$, horizontal stretch by $2$; VA $x = 2$, HA $y = 3$.',
      'Shift up $2$, right $3$; VA $x = 3$, HA $y = 2$.',
    ],
    correctAnswer:
      'Shift right $3$, vertical stretch by $2$; VA $x = 3$, HA $y = 0$.',
    hint: 'Denominator $x - 3 = 0$ fixes the vertical asymptote; check behavior as $|x| \\to \\infty$.',
    solutionSteps: [
      'Replacing $x$ by $x - 3$ shifts right $3$ units, moving the vertical asymptote to $x = 3$.',
      'Multiplying by $2$ vertically stretches distances from $y = 0$, keeping horizontal asymptote $y = 0$.',
    ],
  },
  {
    id: 'q-12-2',
    labId: 'lab-12',
    type: 'numeric',
    difficulty: 'Medium',
    sourceRef: 'Graph Sketching 2 · Q11',
    prompt:
      'Transforming $y = (x + 2)^2$ into $y = (x - 2)^2 + 5$ moves its vertex to $(h, k)$. Compute $h + k$.',
    correctAnswer: '7',
    numericValue: 7,
    numericTolerance: 0.001,
    hint: 'Read the vertex $(h, k)$ directly from $(x - h)^2 + k$.',
    solutionSteps: [
      'Original vertex of $(x + 2)^2$ is $(-2, 0)$.',
      'Shifting $4$ right and $5$ up gives $(x - 2)^2 + 5$, whose vertex is $(2, 5)$.',
      'Thus $h + k = 2 + 5 = 7$.',
    ],
  },
  {
    id: 'q-12-3',
    labId: 'lab-12',
    type: 'mcq',
    difficulty: 'Challenging',
    sourceRef: 'Graph Sketching 2 · Q14',
    prompt:
      'If $(1, 4)$ lies on $y = f(x)$, where does that point map on $y = f\\!\\left(\\frac{x - 3}{2}\\right)$ versus $y = f\\!\\left(\\frac{x}{2} - 3\\right)$?',
    options: [
      '$(5, 4)$ and $(8, 4)$ respectively',
      '$(8, 4)$ and $(5, 4)$ respectively',
      '$(5, 4)$ and $(5, 4)$ (identical graphs)',
      '$(3.5, 4)$ and $(3.5, 8)$',
    ],
    correctAnswer: '$(5, 4)$ and $(8, 4)$ respectively',
    hint: 'Set each inner argument equal to $1$ to find the matching $x$-coordinate.',
    solutionSteps: [
      'For $f\\!\\left(\\frac{x-3}{2}\\right)$: $\\frac{x-3}{2} = 1 \\implies x = 5$, giving $(5, 4)$.',
      'For $f\\!\\left(\\frac{x}{2} - 3\\right)$: $\\frac{x}{2} - 3 = 1 \\implies \\frac{x}{2} = 4 \\implies x = 8$, giving $(8, 4)$.',
    ],
  },
  {
    id: 'q-12-4',
    labId: 'lab-12',
    type: 'mcq',
    difficulty: 'Challenging',
    sourceRef: 'Graph Sketching 2 · Q15',
    prompt:
      'Suppose $f$ has domain $[-2, 6]$ and range $[-1, 4]$. What are the domain and range of $h(x) = 7 - 3f(3 - x)$?',
    options: [
      'Domain $[-3, 5]$, Range $[-5, 10]$',
      'Domain $[-5, 3]$, Range $[-5, 16]$',
      'Domain $[-3, 5]$, Range $[-10, 5]$',
      'Domain $[1, 9]$, Range $[-5, 10]$',
    ],
    correctAnswer: 'Domain $[-3, 5]$, Range $[-5, 10]$',
    hint: 'Enforce $-2 \\le 3 - x \\le 6$ for domain, and map $[-1, 4]$ via $v \\mapsto 7 - 3v$.',
    solutionSteps: [
      'Domain: $-2 \\le 3 - x \\le 6 \\implies -5 \\le -x \\le 3 \\implies -3 \\le x \\le 5$.',
      'Range endpoints: when $f = -1$, $h = 7 - 3(-1) = 10$; when $f = 4$, $h = 7 - 3(4) = -5$.',
      'So range is $[-5, 10]$.',
    ],
  },
  {
    id: 'q-12-5',
    labId: 'lab-12',
    type: 'error-spot',
    difficulty: 'Easy',
    sourceRef: 'Graph Sketching 2 · Q5',
    prompt:
      'A classmate claims $y = f(x + 2)$ shifts the graph of $y = f(x)$ **2 units to the right** because of $+2$. Which point-table check disproves this?',
    options: [
      'Evaluating $f(x+2)$ at $x = -2$ outputs $f(0)$, shifting the point at $x = 0$ to $x = -2$ (2 units LEFT).',
      'Evaluating $f(x+2)$ at $x = 2$ outputs $f(0)$, confirming a right shift.',
      '$+2$ inside parentheses scales height by $2$ rather than shifting.',
      'Evaluating at $x = 0$ gives $f(2) + 2$, shifting vertically upward.',
    ],
    correctAnswer:
      'Evaluating $f(x+2)$ at $x = -2$ outputs $f(0)$, shifting the point at $x = 0$ to $x = -2$ (2 units LEFT).',
    hint: 'Ask which $x$-input is needed to reach $f(0)$ inside $f(x + 2)$.',
    solutionSteps: [
      'To attain the original output $f(u)$, $x + 2$ must equal $u$, so $x = u - 2$.',
      'Specifically, $(0, f(0))$ moves to $(-2, f(0))$, proving a shift of $2$ units LEFT.',
    ],
  },
];
