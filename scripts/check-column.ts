/** npx tsx@4 --tsconfig tsconfig.json scripts/check-column.ts */
import assert from "node:assert/strict";
import { buildDecimalProblem, decimalPlan } from "../lib/column/decimal";
import { buildColumnPlan, type ColumnOp, type ColumnPlan } from "../lib/column/plan";
import { buildRounds } from "../lib/column/rounds";
import {
  buildColumnSteps,
  columnStepPrompt,
  diagnoseColumnStep,
  type DecimalInfo,
} from "../lib/column/steps";

function checkPlaces(plan: ColumnPlan, names: string[], decimal?: DecimalInfo) {
  const steps = buildColumnSteps(plan, decimal);
  const prompts = steps.filter((step) => step.kind === "write")
    .map((step) => columnStepPrompt(plan, step, decimal).split("：")[0]);
  assert.deepEqual(prompts, names);
  for (const step of steps.filter((s) => s.kind === "carry")) {
    const hint = diagnoseColumnStep(plan, step, step.index, decimal);
    assert.equal(hint,
      `くり上がりの 1 は、${names[step.index]} の ひとつ 左（${names[step.index + 1]}）の 上に 書くよ`
    );
  }
}

function checkDecimal(a: string, op: ColumnOp, b: string, names: string[]) {
  const problem = buildDecimalProblem("test", a, b, op, "");
  checkPlaces(decimalPlan(problem), names, problem);
}

checkDecimal("3.2", "+", "3.1", ["小数第1位", "一の位"]);
checkDecimal("1.8", "+", "3.2", ["小数第1位", "一の位"]);
checkDecimal("19.9", "+", "1.1", ["小数第1位", "一の位", "十の位"]);
checkDecimal("92", "−", "3.3", ["小数第1位", "一の位", "十の位"]);
checkDecimal("1.95", "+", "2.5", ["小数第2位", "小数第1位", "一の位"]);
checkPlaces(buildColumnPlan(68, 54, "+"), ["一の位", "十の位", "百の位"]);

// 30 − 4.1 のように、0 から借りて −1 を入力させる問題が混ざらないこと。
for (let i = 0; i < 500; i++) {
  const rounds = buildRounds("decimal");
  assert.equal(rounds.length, 6);
  assert.equal(rounds[5].plan.op, "−");
  assert.equal(rounds[5].decimal?.padTarget, "a");
  for (const { plan, decimal, headline } of rounds) {
    for (const step of buildColumnSteps(plan, decimal)) {
      if (step.kind === "borrow") {
        assert.ok(step.answer >= 0 && step.answer <= 9, headline);
      }
    }
  }
}
console.log("PASS 筆算の位とくり上がりのヒント、500セットのくり下がり");
