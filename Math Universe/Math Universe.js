
/*
 * Math Universe — Scratch / PenguinMod / TurboWarp
 * Mathematical calculators and a large mathematical symbol library.
 */
(function (Scratch) {
  'use strict';

  const A = Scratch.ArgumentType;
  const B = Scratch.BlockType;

  const symbolGroups = [
    {
      section: 'Arithmetic and basic notation',
      symbols: [
        ['plus', 'Plus (+)', '+'],
        ['minus', 'Minus (−)', '−'],
        ['times', 'Times (×)', '×'],
        ['divide', 'Divided by (÷)', '÷'],
        ['obelus', 'Obelus (÷)', '÷'],
        ['divisionTimes', 'Division-times (÷×)', '÷×'],
        ['power', 'Power / superscript (^)', '^'],
        ['superscript2', 'Superscript 2 (²)', '²'],
        ['superscript3', 'Superscript 3 (³)', '³'],
        ['superscriptN', 'Superscript n (ⁿ)', 'ⁿ'],
        ['tetration', 'Tetration (↑↑)', '↑↑'],
        ['tripleArrow', 'Triple up-arrow (↑↑↑)', '↑↑↑'],
        ['knuthArrow', "Knuth's up-arrow (↑)", '↑'],
        ['sqrt', 'Square root (√)', '√'],
        ['nthRoot', 'Nth root (ⁿ√)', 'ⁿ√'],
        ['percent', 'Percent (%)', '%'],
        ['permille', 'Permille (‰)', '‰'],
        ['permyriad', 'Per ten-thousand (‱)', '‱'],
        ['fractionSlash', 'Fraction slash (⁄)', '⁄'],
        ['equals', 'Equals (=)', '='],
        ['notEquals', 'Not equal to (≠)', '≠'],
        ['plusMinus', 'Plus or minus (±)', '±'],
        ['minusPlus', 'Minus or plus (∓)', '∓'],
        ['modulo', 'Modulo (mod)', 'mod'],
        ['nan', 'Not a number (NaN)', 'NaN'],
        ['asterism', 'Asterism (⁂)', '⁂']
      ]
    },
    {
      section: 'Equality, similarity, and comparisons',
      symbols: [
        ['similar', 'Similar to (∼)', '∼'],
        ['approximately', 'Approximately equal (≈)', '≈'],
        ['asympEqual', 'Asymptotically equal (≍)', '≍'],
        ['congruent', 'Congruent to (≅)', '≅'],
        ['identical', 'Identical to (≡)', '≡'],
        ['notIdentical', 'Not identical (≢)', '≢'],
        ['equivalent', 'Equivalent to (≃)', '≃'],
        ['strictlyEquivalent', 'Strictly equivalent (≣)', '≣'],
        ['geometricEquivalent', 'Geometrically equivalent (≑)', '≑'],
        ['correspondsTo', 'Corresponds to (≙)', '≙'],
        ['estimates', 'Estimates (≚)', '≚'],
        ['equiangular', 'Equiangular to (≗)', '≗'],
        ['starEquals', 'Star equals (≛)', '≛'],
        ['deltaEquals', 'Delta equal to (≜)', '≜'],
        ['measuredBy', 'Measured by (≞)', '≞'],
        ['questionedEquals', 'Questioned equal (≟)', '≟'],
        ['approachesLimit', 'Approaches limit (≐)', '≐'],
        ['greater', 'Greater than (>)', '>'],
        ['less', 'Less than (<)', '<'],
        ['greaterEqual', 'Greater than or equal (≥)', '≥'],
        ['lessEqual', 'Less than or equal (≤)', '≤'],
        ['muchGreater', 'Much greater than (≫)', '≫'],
        ['muchLess', 'Much less than (≪)', '≪'],
        ['veryMuchGreater', 'Very much greater than (⋙)', '⋙'],
        ['veryMuchLess', 'Very much less than (⋘)', '⋘'],
        ['notGreater', 'Not greater than (≯)', '≯'],
        ['notLess', 'Not less than (≮)', '≮'],
        ['notGreaterEqual', 'Not greater or equal (≱)', '≱'],
        ['notLessEqual', 'Not less or equal (≰)', '≰'],
        ['lessSimilar', 'Less than or similar (≲)', '≲'],
        ['greaterSimilar', 'Greater than or similar (≳)', '≳'],
        ['precedes', 'Precedes (≺)', '≺'],
        ['succeeds', 'Succeeds (≻)', '≻'],
        ['precedesEqual', 'Precedes or equals (≼)', '≼'],
        ['succeedsEqual', 'Succeeds or equals (≽)', '≽'],
        ['notSimilar', 'Not similar to (≁)', '≁']
      ]
    },
    {
      section: 'Numbers, constants, and number sets',
      symbols: [
        ['real', 'Real numbers (ℝ)', 'ℝ'],
        ['complex', 'Complex numbers (ℂ)', 'ℂ'],
        ['integers', 'Integers (ℤ)', 'ℤ'],
        ['naturals', 'Natural numbers (ℕ)', 'ℕ'],
        ['whole', 'Whole numbers (W)', 'W'],
        ['rationals', 'Rational numbers (ℚ)', 'ℚ'],
        ['irrationals', 'Irrational numbers (ℝ∖ℚ)', 'ℝ∖ℚ'],
        ['hyperreals', 'Hyperreal numbers (*ℝ)', '*ℝ'],
        ['quaternions', 'Quaternions (ℍ)', 'ℍ'],
        ['octonions', 'Octonions (𝕆)', '𝕆'],
        ['primes', 'Prime numbers (ℙ)', 'ℙ'],
        ['goldenRatio', 'Golden ratio (φ)', 'φ'],
        ['pi', 'Pi (π)', 'π'],
        ['capitalPi', 'Capital pi (Π)', 'Π'],
        ['tau', 'Tau (τ)', 'τ'],
        ['euler', "Euler's number (e)", 'e'],
        ['infinity', 'Infinity (∞)', '∞'],
        ['absoluteInfinity', 'Absolute infinity (Ω)', 'Ω'],
        ['omega', 'Lowercase omega (ω)', 'ω'],
        ['aleph', 'Aleph (ℵ)', 'ℵ'],
        ['beth', 'Beth (ℶ)', 'ℶ'],
        ['gimel', 'Gimel (ℷ)', 'ℷ'],
        ['dalet', 'Dalet (ℸ)', 'ℸ'],
        ['hypernumber', 'Hypernumber (ℍ)', 'ℍ'],
        ['terminal', 'Terminal (⊤)', '⊤'],
        ['superterminal', 'Superterminal (⊤⊤)', '⊤⊤'],
        ['hyperterminal', 'Hyperterminal (❉)', '❉']
      ]
    },
    {
      section: 'Set theory and logic',
      symbols: [
        ['emptySet', 'Empty set (∅)', '∅'],
        ['contains', 'Contains (∋)', '∋'],
        ['containedIn', 'Contained in (∈)', '∈'],
        ['elementOf', 'Element of (∈)', '∈'],
        ['notElementOf', 'Not an element of (∉)', '∉'],
        ['containsElement', 'Contains an element of (∋)', '∋'],
        ['subset', 'Subset (⊂)', '⊂'],
        ['subsetEqual', 'Subset or equal (⊆)', '⊆'],
        ['notSubset', 'Not a subset (⊄)', '⊄'],
        ['superset', 'Superset (⊃)', '⊃'],
        ['supersetEqual', 'Superset or equal (⊇)', '⊇'],
        ['union', 'Union (∪)', '∪'],
        ['intersection', 'Intersection (∩)', '∩'],
        ['setMinus', 'Set minus (∖)', '∖'],
        ['powerSet', 'Power set (℘)', '℘'],
        ['multisetUnion', 'Multiset union (⊎)', '⊎'],
        ['coproduct', 'Coproduct (∐)', '∐'],
        ['thereExists', 'There exists (∃)', '∃'],
        ['thereExistsUnique', 'There exists uniquely (∃!)', '∃!'],
        ['forAll', 'For all (∀)', '∀'],
        ['not', 'Not (¬)', '¬'],
        ['and', 'Logical AND (∧)', '∧'],
        ['or', 'Logical OR (∨)', '∨'],
        ['xor', 'Exclusive OR (⊕)', '⊕'],
        ['nxor', 'Exclusive NOR (⊙)', '⊙'],
        ['implies', 'Implies (⇒)', '⇒'],
        ['leadsTo', 'Leads to (⟹)', '⟹'],
        ['biconditional', 'Biconditional (⇔)', '⇔'],
        ['because', 'Because (∵)', '∵'],
        ['therefore', 'Therefore (∴)', '∴'],
        ['as', 'As / varies as (∝)', '∝'],
        ['verum', 'Verum / top (⊤)', '⊤'],
        ['falsum', 'Falsum / bottom (⊥)', '⊥'],
        ['definedAs', 'Defined as (≔)', '≔'],
        ['ratio', 'Ratio (:)', ':']
      ]
    },
    {
      section: 'Calculus and functions',
      symbols: [
        ['integral', 'Integral (∫)', '∫'],
        ['doubleIntegral', 'Double integral (∬)', '∬'],
        ['tripleIntegral', 'Triple integral (∭)', '∭'],
        ['closedIntegral', 'Closed line integral (∮)', '∮'],
        ['surfaceIntegral', 'Surface integral (∯)', '∯'],
        ['volumeIntegral', 'Volume integral (∰)', '∰'],
        ['partial', 'Partial derivative (∂)', '∂'],
        ['differential', 'Differential (d)', 'd'],
        ['nabla', 'Nabla / del (∇)', '∇'],
        ['delta', 'Delta (Δ)', 'Δ'],
        ['smallDelta', 'Lowercase delta (δ)', 'δ'],
        ['limit', 'Limit (lim)', 'lim'],
        ['sigma', 'Summation (Σ)', 'Σ'],
        ['product', 'Product (∏)', '∏'],
        ['variation', 'Variation (δ)', 'δ'],
        ['functionFX', 'Function f(x)', 'f(x)'],
        ['domain', 'Domain', 'Domain'],
        ['range', 'Range', 'Range'],
        ['derivative', 'Derivative (′)', '′'],
        ['doubleDerivative', 'Second derivative (″)', '″'],
        ['gradient', 'Gradient (∇f)', '∇f'],
        ['laplacian', 'Laplacian (Δ)', 'Δ'],
        ['weierstrass', 'Weierstrass p (℘)', '℘'],
        ['gammaFunction', 'Gamma function (Γ)', 'Γ'],
        ['lilGamma', 'Lowercase gamma (γ)', 'γ'],
        ['zetaFunction', 'Zeta function (ζ)', 'ζ'],
        ['epsilon', 'Epsilon (ε)', 'ε'],
        ['theta', 'Theta (θ)', 'θ'],
        ['phi', 'Phi (φ)', 'φ'],
        ['psi', 'Psi (ψ)', 'ψ'],
        ['alpha', 'Alpha (α)', 'α'],
        ['beta', 'Beta (β)', 'β'],
        ['iotaI', 'I (i)', 'i'],
        ['jayJ', 'J (j)', 'j'],
        ['kayK', 'K (k)', 'k'],
        ['eenN', 'N (n)', 'n']
      ]
    },
    {
      section: 'Trigonometry and geometry',
      symbols: [
        ['sine', 'Sine (sin)', 'sin'],
        ['cosine', 'Cosine (cos)', 'cos'],
        ['tangent', 'Tangent (tan)', 'tan'],
        ['arcsine', 'Arcsine (sin⁻¹)', 'sin⁻¹'],
        ['arccosine', 'Arccosine (cos⁻¹)', 'cos⁻¹'],
        ['arctangent', 'Arctangent (tan⁻¹)', 'tan⁻¹'],
        ['cotangent', 'Cotangent (cot)', 'cot'],
        ['arccotangent', 'Arccotangent (cot⁻¹)', 'cot⁻¹'],
        ['cosecant', 'Cosecant (csc)', 'csc'],
        ['secant', 'Secant (sec)', 'sec'],
        ['log', 'Logarithm (log)', 'log'],
        ['naturalLog', 'Natural logarithm (ln)', 'ln'],
        ['degree', 'Degree (°)', '°'],
        ['angle', 'Angle (∠)', '∠'],
        ['rightAngle', 'Right angle (∟)', '∟'],
        ['parallel', 'Parallel (∥)', '∥'],
        ['notParallel', 'Not parallel (∦)', '∦'],
        ['perpendicular', 'Perpendicular (⊥)', '⊥'],
        ['triangle', 'Triangle (△)', '△'],
        ['thereforeAngle', 'Measured angle (∡)', '∡'],
        ['arc', 'Arc (⌒)', '⌒'],
        ['bowtie', 'Bowtie (⋈)', '⋈'],
        ['between', 'Between (≬)', '≬']
      ]
    },
    {
      section: 'Matrices, vectors, and advanced algebra',
      symbols: [
        ['matrixBrackets', 'Matrix brackets ([ ])', '[ ]'],
        ['setBraces', 'Set braces ({ })', '{ }'],
        ['parentheses', 'Parentheses (( ))', '( )'],
        ['flatParentheses', 'Flat parentheses (⦅ ⦆)', '⦅ ⦆'],
        ['angleBrackets', 'Angle brackets (⟨ ⟩)', '⟨ ⟩'],
        ['absoluteBars', 'Absolute value bars (| |)', '| |'],
        ['normBars', 'Norm bars (‖ ‖)', '‖ ‖'],
        ['determinantBars', 'Determinant bars (|A|)', '|A|'],
        ['hermiteConjugate', 'Hermitian conjugate (Aᴴ)', 'Aᴴ'],
        ['tensor', 'Tensor product (⊗)', '⊗'],
        ['smashProduct', 'Smash product (∧)', '∧'],
        ['directSum', 'Direct sum (⊕)', '⊕'],
        ['circledPlus', 'Circled plus (⊕)', '⊕'],
        ['circledTimes', 'Circled times (⊗)', '⊗'],
        ['dotProduct', 'Dot product (·)', '·'],
        ['crossProduct', 'Cross product (×)', '×'],
        ['wreathProduct', 'Wreath product (≀)', '≀'],
        ['semidirectProduct', 'Semidirect product (⋊)', '⋊'],
        ['normalSubgroup', 'Normal subgroup (⊲)', '⊲'],
        ['multimap', 'Multimap (⊸)', '⊸'],
        ['homotopy', 'Homotopy equivalent (≃)', '≃'],
        ['isomorphism', 'Isomorphic to (≅)', '≅'],
        ['mapsto', 'Maps to (↦)', '↦'],
        ['rightArrow', 'Right arrow (→)', '→'],
        ['leftArrow', 'Left arrow (←)', '←'],
        ['doubleArrow', 'Double arrow (⇔)', '⇔'],
        ['dAlembertian', "D'Alembertian (□)", '□'],
        ['pitchfork', 'Pitchfork (⋔)', '⋔'],
        ['starOperator', 'Star operator (⋆)', '⋆'],
        ['malteseCross', 'Maltese cross (✠)', '✠'],
        ['ampersand', 'Ampersand (&)', '&']
      ]
    },
    {
      section: 'Proofs, relations, and rare symbols',
      symbols: [
        ['leftTack', 'Left tack / proves (⊢)', '⊢'],
        ['models', 'Models / double turnstile (⊨)', '⊨'],
        ['forces', 'Forces (⊩)', '⊩'],
        ['doesNotForce', 'Does not force (⊮)', '⊮'],
        ['originalOf', 'Original of (⊶)', '⊶'],
        ['imageOf', 'Image of (⊷)', '⊷'],
        ['tironianEt', 'Tironian et (⁊)', '⁊'],
        ['notExistsUnique', 'There exists uniquely (∃!)', '∃!'],
        ['superterminalMark', 'Superterminal mark (⫫)', '⫫'],
        ['notEquivalent', 'Not equivalent (≭)', '≭'],
        ['notCongruent', 'Not congruent (≇)', '≇'],
        ['proportional', 'Proportional to (∝)', '∝'],
        ['thereforeTriangle', 'Therefore (∴)', '∴'],
        ['becauseTriangle', 'Because (∵)', '∵'],
        ['symmetricDifference', 'Symmetric difference (△)', '△'],
        ['composition', 'Function composition (∘)', '∘'],
        ['prime', 'Prime mark (′)', '′'],
        ['doublePrime', 'Double prime mark (″)', '″'],
        ['top', 'Top (⊤)', '⊤'],
        ['bottom', 'Bottom (⊥)', '⊥'],
        ['verum2', 'Verum (⊤)', '⊤'],
        ['falsum2', 'Falsum (⊥)', '⊥']
      ]
    },
    {
      section: 'More set, proof, and analysis symbols',
      symbols: [
        ['doesNotExist', 'Does not exist (∄)', '∄'],
        ['divides', 'Divides (∣)', '∣'],
        ['doesNotDivide', 'Does not divide (∤)', '∤'],
        ['notSubsetEqual', 'Not a subset or equal (⊈)', '⊈'],
        ['notSupersetEqual', 'Not a superset or equal (⊉)', '⊉'],
        ['notPrecedes', 'Does not precede (⊀)', '⊀'],
        ['notSucceeds', 'Does not succeed (⊁)', '⊁'],
        ['endProof', 'End of proof (∎)', '∎'],
        ['floorBrackets', 'Floor brackets (⌊ ⌋)', '⌊ ⌋'],
        ['ceilingBrackets', 'Ceiling brackets (⌈ ⌉)', '⌈ ⌉'],
        ['horizontalEllipsis', 'Horizontal ellipsis (…)', '…'],
        ['midlineEllipsis', 'Midline ellipsis (⋯)', '⋯'],
        ['verticalEllipsis', 'Vertical ellipsis (⋮)', '⋮'],
        ['diagonalEllipsis', 'Diagonal ellipsis (⋱)', '⋱'],
        ['laplaceTransform', 'Laplace transform (ℒ)', 'ℒ'],
        ['fourierTransform', 'Fourier transform (ℱ)', 'ℱ'],
        ['realPart', 'Real part (ℜ)', 'ℜ'],
        ['imaginaryPart', 'Imaginary part (ℑ)', 'ℑ'],
        ['emptyProduct', 'Empty product (∏ over no terms)', '∏'],
        ['emptySum', 'Empty sum (∑ over no terms)', '∑'],
        ['notProportional', 'Not proportional (∦)', '∦'],
        ['leftRightArrow', 'Left-right arrow (↔)', '↔'],
        ['rightDoubleArrow', 'Right double arrow (⇒)', '⇒'],
        ['leftDoubleArrow', 'Left double arrow (⇐)', '⇐'],
        ['longRightArrow', 'Long right arrow (⟶)', '⟶'],
        ['longLeftArrow', 'Long left arrow (⟵)', '⟵'],
        ['longDoubleArrow', 'Long double arrow (⟺)', '⟺']
      ]
    },
    {
      section: 'More Greek letters',
      symbols: [
        ['zeta', 'Zeta (ζ)', 'ζ'],
        ['eta', 'Eta (η)', 'η'],
        ['iota', 'Iota (ι)', 'ι'],
        ['kappa', 'Kappa (κ)', 'κ'],
        ['lambda', 'Lambda (λ)', 'λ'],
        ['mu', 'Mu (μ)', 'μ'],
        ['nu', 'Nu (ν)', 'ν'],
        ['xi', 'Xi (ξ)', 'ξ'],
        ['omicron', 'Omicron (ο)', 'ο'],
        ['rho', 'Rho (ρ)', 'ρ'],
        ['smallSigma', 'Lowercase sigma (σ)', 'σ'],
        ['finalSigma', 'Final sigma (ς)', 'ς'],
        ['upsilon', 'Upsilon (υ)', 'υ'],
        ['chi', 'Chi (χ)', 'χ'],
        ['capitalAlpha', 'Capital alpha (Α)', 'Α'],
        ['capitalBeta', 'Capital beta (Β)', 'Β'],
        ['capitalGamma', 'Capital gamma (Γ)', 'Γ'],
        ['capitalEpsilon', 'Capital epsilon (Ε)', 'Ε'],
        ['capitalZeta', 'Capital zeta (Ζ)', 'Ζ'],
        ['capitalEta', 'Capital eta (Η)', 'Η'],
        ['capitalTheta', 'Capital theta (Θ)', 'Θ'],
        ['capitalIota', 'Capital iota (Ι)', 'Ι'],
        ['capitalKappa', 'Capital kappa (Κ)', 'Κ'],
        ['capitalLambda', 'Capital lambda (Λ)', 'Λ'],
        ['capitalMu', 'Capital mu (Μ)', 'Μ'],
        ['capitalNu', 'Capital nu (Ν)', 'Ν'],
        ['capitalXi', 'Capital xi (Ξ)', 'Ξ'],
        ['capitalOmicron', 'Capital omicron (Ο)', 'Ο'],
        ['capitalRho', 'Capital rho (Ρ)', 'Ρ'],
        ['capitalSigma', 'Capital sigma (Σ)', 'Σ'],
        ['capitalTau', 'Capital tau (Τ)', 'Τ'],
        ['capitalUpsilon', 'Capital upsilon (Υ)', 'Υ'],
        ['capitalPhi', 'Capital phi (Φ)', 'Φ'],
        ['capitalChi', 'Capital chi (Χ)', 'Χ'],
        ['capitalPsi', 'Capital psi (Ψ)', 'Ψ'],
        ['capitalOmega', 'Capital omega (Ω)', 'Ω']
      ]
    }
  ];

  const allSymbols = [];

  for (const group of symbolGroups) {
    for (const entry of group.symbols) {
      allSymbols.push({
        id: entry[0],
        label: entry[1],
        value: entry[2],
        section: group.section
      });
    }
  }

  const symbolMenuItems = allSymbols.map(item => ({
    text: item.label,
    value: item.id
  }));

  const number = value => {
    const n = Number(value);
    return Number.isNaN(n) ? NaN : n;
  };

  const factorial = value => {
    const n = Math.floor(number(value));
    if (!Number.isFinite(n) || n < 0 || n > 170 || n !== number(value)) return NaN;

    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;

    return result;
  };

  const doubleFactorial = value => {
    const n = number(value);
    if (!Number.isInteger(n) || n < -1 || n > 300) return NaN;
    if (n === -1 || n === 0) return 1;

    let result = 1;
    for (let i = n; i > 1; i -= 2) result *= i;

    return result;
  };

  const subfactorial = value => {
    const n = number(value);
    if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
    if (n === 0) return 1;
    if (n === 1) return 0;

    let previous2 = 1;
    let previous1 = 0;

    for (let i = 2; i <= n; i++) {
      const current = (i - 1) * (previous1 + previous2);
      previous2 = previous1;
      previous1 = current;
    }

    return previous1;
  };

  const superfactorial = value => {
    const n = number(value);
    if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;

    let result = 1;
    let f = 1;

    for (let i = 1; i <= n; i++) {
      f *= i;
      result *= f;
      if (!Number.isFinite(result)) return Infinity;
    }

    return result;
  };

  const hyperfactorial = value => {
    const n = number(value);
    if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;

    let result = 1;

    for (let i = 1; i <= n; i++) {
      result *= Math.pow(i, i);
      if (!Number.isFinite(result)) return Infinity;
    }

    return result;
  };

  const primorial = value => {
    const n = number(value);
    if (!Number.isInteger(n) || n < 0 || n > 10000) return NaN;

    let result = 1;

    for (let candidate = 2; candidate <= n; candidate++) {
      let prime = true;

      for (let divisor = 2; divisor * divisor <= candidate; divisor++) {
        if (candidate % divisor === 0) {
          prime = false;
          break;
        }
      }

      if (prime) {
        result *= candidate;
        if (!Number.isFinite(result)) return Infinity;
      }
    }

    return result;
  };

  const tetration = (baseValue, heightValue) => {
    const base = number(baseValue);
    const height = number(heightValue);

    if (!Number.isFinite(base) ||
        !Number.isInteger(height) ||
        height < 0 ||
        height > 8) return NaN;

    if (height === 0) return 1;
    if (height === 1) return base;
    if (base === 1) return 1;

    let result = base;

    for (let i = 2; i <= height; i++) {
      if (result > 1024) return Infinity;
      result = Math.pow(base, result);
      if (Number.isNaN(result)) return NaN;
      if (!Number.isFinite(result)) return Infinity;
    }

    return result;
  };

  const nthRoot = (degreeValue, radicandValue) => {
    const degree = number(degreeValue);
    const radicand = number(radicandValue);

    if (!Number.isFinite(degree) ||
        !Number.isFinite(radicand) ||
        degree === 0) return NaN;

    if (radicand < 0) {
      if (!Number.isInteger(degree) ||
          Math.abs(degree % 2) !== 1) return NaN;

      return -Math.pow(-radicand, 1 / degree);
    }

    return Math.pow(radicand, 1 / degree);
  };

  const factorialOfDoubleFactorial = value => {
    const df = doubleFactorial(value);

    if (!Number.isFinite(df) ||
        df > 170 ||
        !Number.isInteger(df)) return NaN;

    return subfactorial(df);
  };

  const angleToRadians = (value, mode) =>
    mode === 'degrees'
      ? number(value) * Math.PI / 180
      : number(value);

  const angleFromRadians = (value, mode) =>
    mode === 'degrees'
      ? value * 180 / Math.PI
      : value;

  class MathUniverse {
    constructor() {
      for (const item of allSymbols) {
        this['symbol_' + item.id] = () => item.value;
      }
    }

    getInfo() {
      const blocks = [
        { blockType: B.LABEL, text: 'MATH CALCULATORS' },

        {
          opcode: 'add',
          blockType: B.REPORTER,
          text: '[A] plus [B]',
          arguments: {
            A: { type: A.NUMBER, defaultValue: 2 },
            B: { type: A.NUMBER, defaultValue: 3 }
          }
        },
        {
          opcode: 'subtract',
          blockType: B.REPORTER,
          text: '[A] minus [B]',
          arguments: {
            A: { type: A.NUMBER, defaultValue: 5 },
            B: { type: A.NUMBER, defaultValue: 2 }
          }
        },
        {
          opcode: 'multiply',
          blockType: B.REPORTER,
          text: '[A] times [B]',
          arguments: {
            A: { type: A.NUMBER, defaultValue: 4 },
            B: { type: A.NUMBER, defaultValue: 3 }
          }
        },
        {
          opcode: 'divide',
          blockType: B.REPORTER,
          text: '[A] divided by [B]',
          arguments: {
            A: { type: A.NUMBER, defaultValue: 10 },
            B: { type: A.NUMBER, defaultValue: 2 }
          }
        },
        {
          opcode: 'mod',
          blockType: B.REPORTER,
          text: '[A] modulo [B]',
          arguments: {
            A: { type: A.NUMBER, defaultValue: 10 },
            B: { type: A.NUMBER, defaultValue: 3 }
          }
        },
        {
          opcode: 'power',
          blockType: B.REPORTER,
          text: '[BASE] to the power of [EXPONENT]',
          arguments: {
            BASE: { type: A.NUMBER, defaultValue: 2 },
            EXPONENT: { type: A.NUMBER, defaultValue: 3 }
          }
        },
        {
          opcode: 'tetrate',
          blockType: B.REPORTER,
          text: '[BASE] tetrated to height [HEIGHT]',
          arguments: {
            BASE: { type: A.NUMBER, defaultValue: 2 },
            HEIGHT: { type: A.NUMBER, defaultValue: 3 }
          }
        },
        {
          opcode: 'squareRoot',
          blockType: B.REPORTER,
          text: 'square root of [NUMBER]',
          arguments: {
            NUMBER: { type: A.NUMBER, defaultValue: 81 }
          }
        },
        {
          opcode: 'root',
          blockType: B.REPORTER,
          text: '[DEGREE]th root of [NUMBER]',
          arguments: {
            DEGREE: { type: A.NUMBER, defaultValue: 3 },
            NUMBER: { type: A.NUMBER, defaultValue: 27 }
          }
        },
        {
          opcode: 'logarithm',
          blockType: B.REPORTER,
          text: 'log base [BASE] of [NUMBER]',
          arguments: {
            BASE: { type: A.NUMBER, defaultValue: 10 },
            NUMBER: { type: A.NUMBER, defaultValue: 100 }
          }
        },
        {
          opcode: 'naturalLog',
          blockType: B.REPORTER,
          text: 'natural logarithm of [NUMBER]',
          arguments: {
            NUMBER: { type: A.NUMBER, defaultValue: 10 }
          }
        },
        {
          opcode: 'percentOf',
          blockType: B.REPORTER,
          text: '[PERCENT] percent of [WHOLE]',
          arguments: {
            PERCENT: { type: A.NUMBER, defaultValue: 25 },
            WHOLE: { type: A.NUMBER, defaultValue: 200 }
          }
        },
        {
          opcode: 'asPercent',
          blockType: B.REPORTER,
          text: '[PART] as a percent of [WHOLE]',
          arguments: {
            PART: { type: A.NUMBER, defaultValue: 25 },
            WHOLE: { type: A.NUMBER, defaultValue: 100 }
          }
        },
        {
          opcode: 'factorial',
          blockType: B.REPORTER,
          text: '[N] factorial (n!)',
          arguments: { N: { type: A.NUMBER, defaultValue: 5 } }
        },
        {
          opcode: 'doubleFactorial',
          blockType: B.REPORTER,
          text: '[N] double factorial (n!!)',
          arguments: { N: { type: A.NUMBER, defaultValue: 7 } }
        },
        {
          opcode: 'subfactorial',
          blockType: B.REPORTER,
          text: '[N] subfactorial (!n)',
          arguments: { N: { type: A.NUMBER, defaultValue: 5 } }
        },
        {
          opcode: 'subDoubleFactorial',
          blockType: B.REPORTER,
          text: 'sub-double-factorial of [N] (experimental)',
          arguments: { N: { type: A.NUMBER, defaultValue: 4 } }
        },
        {
          opcode: 'superfactorial',
          blockType: B.REPORTER,
          text: '[N] superfactorial',
          arguments: { N: { type: A.NUMBER, defaultValue: 4 } }
        },
        {
          opcode: 'hyperfactorial',
          blockType: B.REPORTER,
          text: '[N] hyperfactorial',
          arguments: { N: { type: A.NUMBER, defaultValue: 4 } }
        },
        {
          opcode: 'primorial',
          blockType: B.REPORTER,
          text: 'primorial of [N]',
          arguments: { N: { type: A.NUMBER, defaultValue: 11 } }
        },
        {
          opcode: 'absolute',
          blockType: B.REPORTER,
          text: 'absolute value of [N]',
          arguments: { N: { type: A.NUMBER, defaultValue: -12 } }
        },
        {
          opcode: 'norm2D',
          blockType: B.REPORTER,
          text: '2D norm of x [X] and y [Y]',
          arguments: {
            X: { type: A.NUMBER, defaultValue: 3 },
            Y: { type: A.NUMBER, defaultValue: 4 }
          }
        },
        {
          opcode: 'floor',
          blockType: B.REPORTER,
          text: 'floor of [N]',
          arguments: { N: { type: A.NUMBER, defaultValue: 3.8 } }
        },
        {
          opcode: 'ceiling',
          blockType: B.REPORTER,
          text: 'ceiling of [N]',
          arguments: { N: { type: A.NUMBER, defaultValue: 3.2 } }
        },
        {
          opcode: 'round',
          blockType: B.REPORTER,
          text: 'round [N]',
          arguments: { N: { type: A.NUMBER, defaultValue: 3.5 } }
        },
        {
          opcode: 'perMilleOf',
          blockType: B.REPORTER,
          text: '[AMOUNT] per mille of [WHOLE]',
          arguments: {
            AMOUNT: { type: A.NUMBER, defaultValue: 5 },
            WHOLE: { type: A.NUMBER, defaultValue: 1000 }
          }
        },

        { blockType: B.LABEL, text: 'TRIGONOMETRY (CHOOSE DEGREES OR RADIANS)' },

        {
          opcode: 'sin',
          blockType: B.REPORTER,
          text: 'sine of [ANGLE] [MODE]',
          arguments: {
            ANGLE: { type: A.NUMBER, defaultValue: 30 },
            MODE: { type: A.STRING, menu: 'ANGLE_MODE' }
          }
        },
        {
          opcode: 'cos',
          blockType: B.REPORTER,
          text: 'cosine of [ANGLE] [MODE]',
          arguments: {
            ANGLE: { type: A.NUMBER, defaultValue: 60 },
            MODE: { type: A.STRING, menu: 'ANGLE_MODE' }
          }
        },
        {
          opcode: 'tan',
          blockType: B.REPORTER,
          text: 'tangent of [ANGLE] [MODE]',
          arguments: {
            ANGLE: { type: A.NUMBER, defaultValue: 45 },
            MODE: { type: A.STRING, menu: 'ANGLE_MODE' }
          }
        },
        {
          opcode: 'asin',
          blockType: B.REPORTER,
          text: 'arcsine of [N] [MODE]',
          arguments: {
            N: { type: A.NUMBER, defaultValue: 0.5 },
            MODE: { type: A.STRING, menu: 'ANGLE_MODE' }
          }
        },
        {
          opcode: 'acos',
          blockType: B.REPORTER,
          text: 'arccosine of [N] [MODE]',
          arguments: {
            N: { type: A.NUMBER, defaultValue: 0.5 },
            MODE: { type: A.STRING, menu: 'ANGLE_MODE' }
          }
        },
        {
          opcode: 'atan',
          blockType: B.REPORTER,
          text: 'arctangent of [N] [MODE]',
          arguments: {
            N: { type: A.NUMBER, defaultValue: 1 },
            MODE: { type: A.STRING, menu: 'ANGLE_MODE' }
          }
        },
        {
          opcode: 'cot',
          blockType: B.REPORTER,
          text: 'cotangent of [ANGLE] [MODE]',
          arguments: {
            ANGLE: { type: A.NUMBER, defaultValue: 45 },
            MODE: { type: A.STRING, menu: 'ANGLE_MODE' }
          }
        },
        {
          opcode: 'acot',
          blockType: B.REPORTER,
          text: 'arccotangent of [N] [MODE]',
          arguments: {
            N: { type: A.NUMBER, defaultValue: 1 },
            MODE: { type: A.STRING, menu: 'ANGLE_MODE' }
          }
        },
        {
          opcode: 'csc',
          blockType: B.REPORTER,
          text: 'cosecant of [ANGLE] [MODE]',
          arguments: {
            ANGLE: { type: A.NUMBER, defaultValue: 30 },
            MODE: { type: A.STRING, menu: 'ANGLE_MODE' }
          }
        },
        {
          opcode: 'sec',
          blockType: B.REPORTER,
          text: 'secant of [ANGLE] [MODE]',
          arguments: {
            ANGLE: { type: A.NUMBER, defaultValue: 60 },
            MODE: { type: A.STRING, menu: 'ANGLE_MODE' }
          }
        },

        { blockType: B.LABEL, text: 'COMPARISONS AND LOGIC' },

        {
          opcode: 'compare',
          blockType: B.BOOLEAN,
          text: '[A] [RELATION] [B]',
          arguments: {
            A: { type: A.NUMBER, defaultValue: 2 },
            RELATION: { type: A.STRING, menu: 'RELATION_MENU' },
            B: { type: A.NUMBER, defaultValue: 2 }
          }
        },
        {
          opcode: 'logicalNot',
          blockType: B.BOOLEAN,
          text: 'NOT [VALUE]',
          arguments: { VALUE: { type: A.BOOLEAN } }
        },
        {
          opcode: 'logicalAnd',
          blockType: B.BOOLEAN,
          text: '[A] AND [B]',
          arguments: {
            A: { type: A.BOOLEAN },
            B: { type: A.BOOLEAN }
          }
        },
        {
          opcode: 'logicalOr',
          blockType: B.BOOLEAN,
          text: '[A] OR [B]',
          arguments: {
            A: { type: A.BOOLEAN },
            B: { type: A.BOOLEAN }
          }
        },
        {
          opcode: 'logicalXor',
          blockType: B.BOOLEAN,
          text: '[A] XOR [B]',
          arguments: {
            A: { type: A.BOOLEAN },
            B: { type: A.BOOLEAN }
          }
        },
        {
          opcode: 'logicalNxor',
          blockType: B.BOOLEAN,
          text: '[A] NXOR [B]',
          arguments: {
            A: { type: A.BOOLEAN },
            B: { type: A.BOOLEAN }
          }
        },
        {
          opcode: 'implies',
          blockType: B.BOOLEAN,
          text: '[A] implies [B]',
          arguments: {
            A: { type: A.BOOLEAN },
            B: { type: A.BOOLEAN }
          }
        },
        {
          opcode: 'biconditional',
          blockType: B.BOOLEAN,
          text: '[A] if and only if [B]',
          arguments: {
            A: { type: A.BOOLEAN },
            B: { type: A.BOOLEAN }
          }
        },

        { blockType: B.LABEL, text: 'CONSTANTS AND NOTATION HELPERS' },

        {
          opcode: 'piValue',
          blockType: B.REPORTER,
          text: 'pi (π) value'
        },
        {
          opcode: 'tauValue',
          blockType: B.REPORTER,
          text: 'tau (τ) value'
        },
        {
          opcode: 'eValue',
          blockType: B.REPORTER,
          text: "Euler's number (e) value"
        },
        {
          opcode: 'phiValue',
          blockType: B.REPORTER,
          text: 'golden ratio (φ) value'
        },
        {
          opcode: 'infinityValue',
          blockType: B.REPORTER,
          text: 'positive infinity value'
        },
        {
          opcode: 'fractionText',
          blockType: B.REPORTER,
          text: 'fraction text: [NUMERATOR] over [DENOMINATOR]',
          arguments: {
            NUMERATOR: { type: A.STRING, defaultValue: '1' },
            DENOMINATOR: { type: A.STRING, defaultValue: '2' }
          }
        },
        {
          opcode: 'pemdas',
          blockType: B.REPORTER,
          text: 'PEMDAS order of operations'
        },
        {
          opcode: 'getSymbol',
          blockType: B.REPORTER,
          text: 'symbol [SYMBOL]',
          arguments: {
            SYMBOL: { type: A.STRING, menu: 'SYMBOL_MENU' }
          }
        }
      ];

      // Add a separate reporter for every symbol.
      for (const group of symbolGroups) {
        blocks.push({
          blockType: B.LABEL,
          text: group.section.toUpperCase()
        });

        for (const item of group.symbols) {
          blocks.push({
            opcode: 'symbol_' + item[0],
            blockType: B.REPORTER,
            text: item[1]
          });
        }
      }

      return {
        id: 'mathuniverse',
        name: 'Math Universe',
        color1: '#6554C0',
        color2: '#51429B',
        color3: '#3F3378',
        blocks: blocks,

        menus: {
          ANGLE_MODE: {
            acceptReporters: true,
            items: [
              { text: 'degrees', value: 'degrees' },
              { text: 'radians', value: 'radians' }
            ]
          },

          RELATION_MENU: {
            acceptReporters: true,
            items: [
              { text: '= equal', value: '=' },
              { text: '≠ not equal', value: '!=' },
              { text: '> greater than', value: '>' },
              { text: '< less than', value: '<' },
              { text: '≥ greater or equal', value: '>=' },
              { text: '≤ less or equal', value: '<=' },
              { text: '≈ approximately equal', value: '≈' },
              { text: '≃ equivalent', value: '≃' },
              { text: '≅ congruent', value: '≅' },
              { text: '≡ identical', value: '≡' },
              { text: '∼ similar', value: '∼' },
              { text: '≫ much greater', value: '≫' },
              { text: '≪ much less', value: '≪' },
              { text: '≳ greater or similar', value: '≳' },
              { text: '≲ less or similar', value: '≲' }
            ]
          },

          SYMBOL_MENU: {
            acceptReporters: true,
            items: symbolMenuItems
          }
        }
      };
    }

    add(args) {
      return number(args.A) + number(args.B);
    }

    subtract(args) {
      return number(args.A) - number(args.B);
    }

    multiply(args) {
      return number(args.A) * number(args.B);
    }

    divide(args) {
      return number(args.A) / number(args.B);
    }

    mod(args) {
      return number(args.A) % number(args.B);
    }

    power(args) {
      return Math.pow(number(args.BASE), number(args.EXPONENT));
    }

    tetrate(args) {
      return tetration(args.BASE, args.HEIGHT);
    }

    squareRoot(args) {
      return Math.sqrt(number(args.NUMBER));
    }

    root(args) {
      return nthRoot(args.DEGREE, args.NUMBER);
    }

    logarithm(args) {
      const base = number(args.BASE);
      const n = number(args.NUMBER);

      if (base <= 0 || base === 1 || n <= 0) return NaN;

      return Math.log(n) / Math.log(base);
    }

    naturalLog(args) {
      return Math.log(number(args.NUMBER));
    }

    percentOf(args) {
      return number(args.PERCENT) / 100 * number(args.WHOLE);
    }

    asPercent(args) {
      return number(args.PART) / number(args.WHOLE) * 100;
    }

    factorial(args) {
      return factorial(args.N);
    }

    doubleFactorial(args) {
      return doubleFactorial(args.N);
    }

    subfactorial(args) {
      return subfactorial(args.N);
    }

    subDoubleFactorial(args) {
      return factorialOfDoubleFactorial(args.N);
    }

    superfactorial(args) {
      return superfactorial(args.N);
    }

    hyperfactorial(args) {
      return hyperfactorial(args.N);
    }

    primorial(args) {
      return primorial(args.N);
    }

    absolute(args) {
      return Math.abs(number(args.N));
    }

    norm2D(args) {
      return Math.hypot(number(args.X), number(args.Y));
    }

    floor(args) {
      return Math.floor(number(args.N));
    }

    ceiling(args) {
      return Math.ceil(number(args.N));
    }

    round(args) {
      return Math.round(number(args.N));
    }

    perMilleOf(args) {
      return number(args.AMOUNT) / 1000 * number(args.WHOLE);
    }

    sin(args) {
      return Math.sin(angleToRadians(args.ANGLE, args.MODE));
    }

    cos(args) {
      return Math.cos(angleToRadians(args.ANGLE, args.MODE));
    }

    tan(args) {
      return Math.tan(angleToRadians(args.ANGLE, args.MODE));
    }

    asin(args) {
      return angleFromRadians(Math.asin(number(args.N)), args.MODE);
    }

    acos(args) {
      return angleFromRadians(Math.acos(number(args.N)), args.MODE);
    }

    atan(args) {
      return angleFromRadians(Math.atan(number(args.N)), args.MODE);
    }

    cot(args) {
      return 1 / Math.tan(angleToRadians(args.ANGLE, args.MODE));
    }

    acot(args) {
      return angleFromRadians(
        Math.atan2(1, number(args.N)),
        args.MODE
      );
    }

    csc(args) {
      return 1 / Math.sin(angleToRadians(args.ANGLE, args.MODE));
    }

    sec(args) {
      return 1 / Math.cos(angleToRadians(args.ANGLE, args.MODE));
    }

    compare(args) {
      const a = number(args.A);
      const b = number(args.B);
      const relation = args.RELATION;

      const tolerance =
        1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

      switch (relation) {
        case '=':
          return a === b;

        case '!=':
          return a !== b;

        case '>':
          return a > b;

        case '<':
          return a < b;

        case '>=':
          return a >= b;

        case '<=':
          return a <= b;

        case '≈':
        case '∼':
          return Math.abs(a - b) <= tolerance;

        case '≃':
        case '≅':
        case '≡':
          return a === b;

        case '≫':
          return a > b &&
            Math.abs(a) >= Math.abs(b) * 10;

        case '≪':
          return a < b &&
            Math.abs(b) >= Math.abs(a) * 10;

        case '≳':
          return a > b ||
            Math.abs(a - b) <= tolerance;

        case '≲':
          return a < b ||
            Math.abs(a - b) <= tolerance;

        default:
          return false;
      }
    }

    logicalNot(args) {
      return !args.VALUE;
    }

    logicalAnd(args) {
      return Boolean(args.A) && Boolean(args.B);
    }

    logicalOr(args) {
      return Boolean(args.A) || Boolean(args.B);
    }

    logicalXor(args) {
      return Boolean(args.A) !== Boolean(args.B);
    }

    logicalNxor(args) {
      return Boolean(args.A) === Boolean(args.B);
    }

    implies(args) {
      return !Boolean(args.A) || Boolean(args.B);
    }

    biconditional(args) {
      return Boolean(args.A) === Boolean(args.B);
    }

    piValue() {
      return Math.PI;
    }

    tauValue() {
      return Math.PI * 2;
    }

    eValue() {
      return Math.E;
    }

    phiValue() {
      return (1 + Math.sqrt(5)) / 2;
    }

    infinityValue() {
      return Infinity;
    }

    fractionText(args) {
      return String(args.NUMERATOR) +
        '/' +
        String(args.DENOMINATOR);
    }

    pemdas() {
      return 'Parentheses → Exponents → Multiplication/Division → Addition/Subtraction';
    }

    getSymbol(args) {
      const item = allSymbols.find(
        entry => entry.id === args.SYMBOL
      );

      return item ? item.value : '';
    }
  }

  Scratch.extensions.register(new MathUniverse());

})(Scratch);
