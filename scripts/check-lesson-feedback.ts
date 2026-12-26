/** 第8段階。npx tsx --tsconfig tsconfig.json scripts/check-lesson-feedback.ts */
import assert from "node:assert/strict";
import { buildMultiplyPlan } from "../lib/multiply/plan";
import { buildMultiplySteps, multiplyWholeValue } from "../lib/multiply/steps";
import { buildColumnPlan } from "../lib/column/plan";
import { buildDecimalProblem, decimalPlan } from "../lib/column/decimal";
import { buildColumnSteps, columnStepPrompt, diagnoseColumnStep } from "../lib/column/steps";
import { generatePercentPlans } from "../lib/percent/generate";
import { diagnoseRead as percentRead, stageNote } from "../lib/percent/steps";
import { generateFactorPlans } from "../lib/factors/generate";
import { diagnoseDenominator } from "../lib/factors/steps";
import { diagnoseAdvance, diagnoseRead as clockRead, diagnoseSet } from "../lib/clock/steps";
import { generateDecimalPlans } from "../lib/decimal/generate";
import { diagnoseCompute, diagnoseDirection } from "../lib/decimal/steps";
import { diagnoseLook, diagnoseWrite } from "../lib/round/steps";
import { guessComment } from "../lib/protractor/steps";
import { diagnose } from "../lib/quiz/diagnose";
import { buildPlan } from "../lib/division/plan";
import { buildSteps, diagnoseStep } from "../lib/division/steps";
import { generateFracDivPlans } from "../lib/fracdiv/generate";
import { diagnoseRule } from "../lib/fracdiv/steps";
import { entryOf } from "../lib/romaji/table";
import { judge } from "../lib/romaji/steps";

// 部分積を足すときも、1けたと、くり上がる前の和の両方を認める。
for (const [a, b, sum] of [[94, 33, 10], [23, 32, 13]]) {
  const plan = buildMultiplyPlan(a, b);
  const step = buildMultiplySteps(plan).find(s => s.kind === "add" && s.column === 1)!;
  assert.equal(step.answer, sum % 10);
  assert.equal(multiplyWholeValue(plan, step), sum);
  assert.equal(plan.total, a * b);
}
for (let a = 10; a <= 99; a++) {
  for (let b = 10; b <= 99; b++) {
    const plan = buildMultiplyPlan(a, b);
    const first = a * (b % 10), second = a * (b - b % 10);
    for (const step of buildMultiplySteps(plan).filter(s => s.kind === "add")) {
      const place = 10 ** step.column;
      const carry = Number(first % place + second % place >= place);
      const sum = Math.floor(first / place) % 10 + Math.floor(second / place) % 10 + carry;
      assert.equal(step.answer, Math.floor(a * b / place) % 10);
      assert.equal(multiplyWholeValue(plan, step), sum >= 10 ? sum : null);
    }
  }
}

const decimal = buildDecimalProblem("test", "88", "8.3", "−", "");
for (const [plan, info, expected] of [
  [buildColumnPlan(615, 318, "−"), undefined, /十の位.*0 から 1/],
  [decimalPlan(decimal), decimal, /一の位.*7 から 8/],
] as const) {
  const step = buildColumnSteps(plan, info).find(s => s.kind === "borrow" && s.index === 1)!;
  assert.match(columnStepPrompt(plan, step, info), expected);
}
for (const [a, b, wrong, direction] of [["88", "8.3", 2, "右"], ["1.95", "2.5", 1, "左"]] as const) {
  const info = buildDecimalProblem("point", a, b, "+", "");
  const plan = decimalPlan(info);
  const step = buildColumnSteps(plan, info).find(s => s.kind === "point")!;
  assert.ok(diagnoseColumnStep(plan, step, wrong, info)?.includes(direction));
}

const [, , up, down] = generatePercentPlans();
const sale = { ...down, baseValue: 800, givenPercent: 30, targetPercent: 70, answer: 560 };
assert.match(percentRead(sale, 240)!, /安くなった.*800円 − 240円 ＝ 560円/);
assert.equal(percentRead(sale, 560), null);
assert.match(stageNote(sale), /100% より 小さい/);
assert.match(percentRead(up, up.baseValue * up.givenPercent! / 100)!, /ふえた.*＋/);
const den = generateFactorPlans()[2];
assert.match(diagnoseDenominator(den, 0)!, /分母は 0 に できない/);
assert.equal(diagnoseDenominator(den, den.target), null);
assert.match(diagnoseDenominator(den, den.target * 2)!, /そろう/);

const clock = { id: "back", question: "", stage: "", start: 555, delta: -40, end: 515 };
assert.match(clockRead(clock, 9, 35)!, /もどって 8時/);
assert.equal(clockRead(clock, 8, 35), null);
assert.match(diagnoseAdvance(clock, -45), /5分 もどりすぎ/);
const forward = { ...clock, start: 695, delta: 35, end: 10 };
assert.match(clockRead(forward, 11, 10)!, /すすんで 12時/);
assert.match(diagnoseAdvance(forward, 40), /5分 すすみすぎ/);
assert.match(diagnoseSet({ ...clock, start: 540 }, 480), /9 を さしている/);

const decimals = generateDecimalPlans();
const small = { ...decimals[0], base: 5, factor: 0.6, answer: 3 };
assert.doesNotMatch(diagnoseCompute(small, 0)!, /分の1|倍に/);
assert.match(diagnoseCompute(small, 0.03)!, /100 分の1/);
assert.match(diagnoseCompute(small, 0.3)!, /10 分の1/);
assert.doesNotMatch(diagnoseCompute({ ...small, base: 7, answer: 4.2 }, 0.4)!, /分の1/);
for (const q of decimals) {
  const text = diagnoseDirection(q, !q.bigger)!;
  assert.ok(text.includes(q.bigger ? "「小さくなる」" : "「大きくなる」"));
  assert.ok(text.includes(q.factor < 1 ? "1より 小さい" : "1より 大きい"));
}

const round = {
  id: "round", question: "", stage: "", kind: "significant" as const,
  value: 19643, keepExp: 3, lookExp: 2, roundUp: true, answer: 20000,
};
assert.match(diagnoseLook(round, 4)!, /百の位.*千の位に 1/);
assert.equal(diagnoseLook(round, 2), null);
assert.match(diagnoseWrite(round, 20100)!, /千の位より 下/);
assert.match(guessComment(90, 155), /直角より 65度 大きい/);
assert.match(guessComment(90, 45), /直角より 45度 小さい/);
assert.match(guessComment(105, 90), /ちょうど 直角/);
assert.match(guessComment(110, 155), /当たっている/);

function feedback(a: number, op: "+" | "−", b: number, typed: number) {
  const answer = op === "+" ? a + b : a - b;
  return diagnose({ id: "test", a, op, b, answer }, typed) ?? "";
}
assert.doesNotMatch(feedback(2, "+", 5, 17), /くり上がり/);
assert.doesNotMatch(feedback(7, "−", 2, 15), /くり下がり/);
assert.match(feedback(8, "+", 7, 5), /くり上がり/);
assert.match(feedback(13, "−", 6, 17), /くり下がり/);
for (const [a, b, input] of [[52, 4, 11], [197, 50, 57]]) {
  const plan = buildPlan(a, b);
  const step = buildSteps(plan).find(s => s.kind === "subtract")!;
  assert.match(diagnoseStep(plan, step, input)!, /10 大きい/);
}
assert.match(feedback(143, "−", 96, 147), /百の位からの くり下がり/);
assert.doesNotMatch(feedback(197, "−", 150, 147), /くり下がり/);

const frac = generateFracDivPlans()[0];
const twoFifths = { ...frac, length: { numerator: 2, denominator: 5 } };
assert.match(diagnoseRule(twoFifths, "same")!, /2倍して、5で わる.*2で わって、5を かける.*5\/2/);
assert.equal(diagnoseRule(twoFifths, "flip-divisor"), null);
assert.doesNotMatch(diagnoseRule({ ...frac, length: { numerator: 1, denominator: 5 } }, "same")!, /1倍/);
const tsu = entryOf("つ")!;
assert.equal(judge(tsu, "tu").kind, "correct");
const alt = judge(tsu, "tsu");
assert.ok(alt.kind === "alternate" && alt.note.includes("tsu") && alt.note.includes("tu"));
assert.doesNotMatch(alt.note, /学校/);
console.log("PASS 14教材の説明・判定、2けた同士のかけ算8,100通り");
