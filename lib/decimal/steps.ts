import { expressionOf, meaningOf, round1, type DecimalPlan } from "./plan";

/**
 * 小数のかけ算・わり算の、1手ごとの問いと、間違えたときに返す言葉。
 *
 * 手は2つ。**向きを先、計算をあと。**
 *
 * 1. `direction` 答えは もとの数より 大きい？ 小さい？
 * 2. `compute`   計算して 打つ
 *
 * 逆にすると、思い込みが表に出てこないまま素通りする。
 */

export type DecimalStepKind = "direction" | "compute";

export const DECIMAL_STEP_KINDS: DecimalStepKind[] = ["direction", "compute"];

export const DECIMAL_STEP_LABEL: Record<DecimalStepKind, string> = {
  direction: "大きくなるか、小さくなるか",
  compute: "計算する",
};

export const DECIMAL_STEP_SHORT: Record<DecimalStepKind, string> = {
  direction: "どっち",
  compute: "計算",
};

/** 向きを外していたら、計算が合っていても意味が分かっていない。 */
export const DECIMAL_ADVICE_PRIORITY: DecimalStepKind[] = ["direction", "compute"];

export function decimalPrompt(plan: DecimalPlan, kind: DecimalStepKind): string {
  return kind === "direction"
    ? `答えは ${plan.base} より 大きい？ 小さい？`
    : `${expressionOf(plan)} は いくつ？`;
}

/** 選んだ向きと、かける数・わる数が 1 より大きいかを確かめる。 */
export function diagnoseDirection(plan: DecimalPlan, saidBigger: boolean): string | null {
  if (saidBigger === plan.bigger) return null;

  const picked = saidBigger ? "大きくなる" : "小さくなる";
  const number = plan.op === "×" ? "かける数" : "わる数";
  const side = plan.factor < 1 ? "小さい" : "大きい";
  return `「${picked}」を えらんだね。${number}の ${plan.factor} は 1より ${side}よ。${meaningOf(plan)}`;
}

/**
 * 計算がちがうとき。
 *
 * 小数点の位置ちがいを、いちばん先に拾う。ここが小数の計算でいちばん多い。
 */
export function diagnoseCompute(plan: DecimalPlan, typed: number): string | null {
  const want = plan.answer;
  if (Math.abs(typed - want) < 1e-9) return null;

  if (typed === 0) {
    return `答えは 0 より 大きいよ。小数点の 位置も たしかめよう。${expressionOf(plan)} = ${want}`;
  }

  for (const scale of [10, 100]) {
    if (Math.abs(typed - want * scale) < 1e-9) {
      return `小数点の いちが ちがうよ。${scale} 倍に なっている。答えは ${want}`;
    }
    if (Math.abs(typed * scale - want) < 1e-9) {
      return `小数点の いちが ちがうよ。${scale} 分の1に なっている。答えは ${want}`;
    }
  }

  // 1けたに丸めた値が一致するだけなら、倍率を断定しない。
  if ([10, 100].some((scale) => typed === round1(want / scale))) {
    return `小数点の 位置を たしかめよう。${expressionOf(plan)} = ${want} だよ`;
  }

  // かけ算とわり算を取りちがえた形
  const swapped = plan.op === "×" ? plan.base / plan.factor : plan.base * plan.factor;
  if (Math.abs(typed - swapped) < 1e-9) {
    return plan.op === "×"
      ? `わってしまっているね。${expressionOf(plan)} = ${want}`
      : `かけてしまっているね。${expressionOf(plan)} = ${want}`;
  }

  // 向きだけは合っているか
  const rightSide = plan.bigger ? typed > plan.base : typed < plan.base;
  if (!rightSide) {
    return `さっき えらんだ とおり、答えは ${plan.base} より ${plan.bigger ? "大きい" : "小さい"} はず。${expressionOf(plan)} = ${want}`;
  }

  return `${expressionOf(plan)} = ${want} だよ`;
}

export function decimalAdviceFor(kind: DecimalStepKind): { text: string } | null {
  switch (kind) {
    case "direction":
      return {
        text: "分かれ目は 1。かける数が 1より 小さければ 答えは 小さくなり、わる数が 1より 小さければ 答えは 大きくなる。計算する前に、かける数・わる数と 1 を くらべよう。",
      };
    case "compute":
      return {
        text: "小数のかけ算は、小数点が ないものとして 計算してから、小数点を もどす。わり算は、わる数を 整数に なおしてから。答えが 出たら、大きくなる はずだったか 小さくなる はずだったかで たしかめよう。",
      };
  }
}
