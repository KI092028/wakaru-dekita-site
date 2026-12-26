import type { QuizUnit, Subject, UnitKind } from "./types";

/**
 * 単元マスタ。**教科書でならう順に並べる。**
 *
 * 単元が増えたので、一覧では `grade` ごとに見出しを付けて区切る（→ requirements.md 5.5）。
 * ここの並び順が、そのまま画面の並び順になる。
 */
export const quizUnits: QuizUnit[] = [
  {
    slug: "add-sub",
    title: "たし算・ひき算",
    subject: "math",
    grade: 1,
    gradeThrough: 2,
    gradeLabel: "1〜2年生",
    kind: "drill",
    description: "20までの かずで けいさんしよう。",
    available: true,
    scale: "10もん",
  },
  {
    slug: "tens",
    title: "10のなかま",
    subject: "math",
    grade: 1,
    gradeThrough: 6,
    gradeLabel: "1年生〜",
    kind: "drill",
    description: "7と いくつで 10に なるかな？",
    available: true,
    scale: "10もん",
  },
  {
    slug: "carry",
    title: "くり上がり・くり下がり",
    subject: "math",
    grade: 1,
    gradeThrough: 2,
    gradeLabel: "1〜2年生",
    kind: "steps",
    description: "10の まとまりを つくってみよう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "times-meaning",
    title: "かけ算の意味",
    subject: "math",
    grade: 2,
    gradeThrough: 3,
    gradeLabel: "2〜3年生",
    kind: "figure",
    description: "絵を見て、いくつ分か さがそう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "product-game",
    title: "かけ算じんとり",
    subject: "math",
    grade: 3,
    gradeThrough: 6,
    gradeLabel: "3年生〜",
    kind: "game",
    description: "かけ算の こたえの マスを 4つ ならべよう。",
    available: true,
    scale: "2人で たいせん",
  },
  {
    slug: "times-table",
    title: "九九",
    subject: "math",
    grade: 2,
    gradeThrough: 3,
    gradeLabel: "2〜3年生",
    kind: "drill",
    description: "1のだんから 9のだんまで ちょうせん！",
    available: true,
    scale: "10もん",
  },
  {
    slug: "time",
    title: "時こく・時間",
    subject: "math",
    grade: 2,
    gradeThrough: 3,
    gradeLabel: "2〜3年生",
    kind: "figure",
    description: "時計の はりを 回してみよう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "column-add-sub",
    title: "たし算・ひき算のひっ算",
    subject: "math",
    grade: 2,
    gradeThrough: 3,
    gradeLabel: "2〜3年生",
    kind: "steps",
    description: "くらいを そろえて 書いてみよう。",
    available: true,
    scale: "6もん",
  },
  {
    slug: "column-multiply",
    title: "かけ算のひっ算",
    subject: "math",
    grade: 3,
    gradeThrough: 4,
    gradeLabel: "3〜4年生",
    kind: "steps",
    description: "2だんめは どこから 書きはじめる？",
    available: true,
    scale: "4もん",
  },
  {
    slug: "long-division",
    title: "わり算のひっ算",
    subject: "math",
    grade: 3,
    gradeThrough: 4,
    gradeLabel: "3〜4年生",
    kind: "steps",
    description: "たてて、かけて、ひいて、おろそう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "long-division-2",
    title: "わり算のひっ算（2けたでわる）",
    subject: "math",
    grade: 4,
    gradeLabel: "4年生",
    kind: "steps",
    description: "いくつ 入りそうか 見当をつけよう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "column-decimal",
    title: "小数のたし算・ひき算",
    subject: "math",
    grade: 4,
    gradeLabel: "4年生",
    kind: "steps",
    description: "小数点を たてに そろえよう。",
    available: true,
    scale: "6もん",
  },
  {
    slug: "rounding",
    title: "がい数（四捨五入）",
    subject: "math",
    grade: 4,
    gradeLabel: "4年生",
    kind: "steps",
    description: "どの位を 見ればいいかな？",
    available: true,
    scale: "4もん",
  },
  {
    slug: "area-perimeter",
    title: "面積と周りの長さ",
    subject: "math",
    grade: 4,
    gradeLabel: "4年生",
    kind: "figure",
    description: "形をかえて マスの数を くらべよう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "angle",
    title: "角の大きさ",
    subject: "math",
    grade: 4,
    gradeLabel: "4年生",
    kind: "figure",
    description: "分度器を 動かして はかろう。",
    available: true,
    scale: "6もん",
  },
  {
    slug: "mixed",
    title: "仮分数・帯分数",
    subject: "math",
    grade: 4,
    gradeLabel: "4年生",
    kind: "steps",
    description: "同じ大きさの 分数に 書きかえよう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "fractions",
    title: "分数",
    subject: "math",
    grade: 4,
    gradeThrough: 5,
    gradeLabel: "4〜5年生",
    kind: "drill",
    description: "分数の たし算と ひき算を しよう。",
    available: true,
    scale: "10もん",
  },
  {
    slug: "decimal-size",
    title: "小数のかけ算・わり算",
    subject: "math",
    grade: 5,
    gradeLabel: "5年生",
    kind: "figure",
    description: "答えは もとの数より 大きくなるかな？",
    available: true,
    scale: "4もん",
  },
  {
    slug: "multiples-factors",
    title: "公倍数・公約数",
    subject: "math",
    grade: 5,
    gradeLabel: "5年生",
    kind: "figure",
    description: "数に しるしをつけて 重なりを さがそう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "triangle-area",
    title: "三角形・平行四辺形の面積",
    subject: "math",
    grade: 5,
    gradeLabel: "5年生",
    kind: "figure",
    description: "図形を 切って 動かしてみよう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "per-unit",
    title: "単位量あたりの大きさ",
    subject: "math",
    grade: 5,
    gradeLabel: "5年生",
    kind: "figure",
    description: "1つ分に そろえて くらべよう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "percent",
    title: "割合・百分率",
    subject: "math",
    grade: 5,
    gradeLabel: "5年生",
    kind: "figure",
    description: "どの量が 100％に なるかな？",
    available: true,
    scale: "4もん",
  },
  {
    slug: "fraction-divide",
    title: "分数のわり算",
    subject: "math",
    grade: 6,
    gradeLabel: "6年生",
    kind: "figure",
    description: "逆数をかける 理由を 図で考えよう。",
    available: true,
    scale: "4もん",
  },
  {
    slug: "prefectures",
    title: "都道府県",
    subject: "social",
    grade: 4,
    gradeThrough: 6,
    gradeLabel: "4年生〜",
    kind: "game",
    description: "地図を タッチして 県を 見つけよう。",
    available: true,
    scale: "地方を えらぶ",
  },
  {
    slug: "capitals",
    title: "県庁所在地",
    subject: "social",
    grade: 4,
    gradeThrough: 6,
    gradeLabel: "4年生〜",
    kind: "game",
    description: "この まちが あるのは 何県かな？",
    available: true,
    scale: "県名と ちがう 18県",
  },
  {
    slug: "romaji",
    title: "ローマ字",
    subject: "japanese",
    grade: 3,
    gradeThrough: 6,
    gradeLabel: "3年生〜",
    kind: "drill",
    description: "ひらがなを 見て キーボードで 打とう。",
    available: true,
    scale: "10もん",
  },
  {
    slug: "manuscript",
    title: "原稿用紙",
    subject: "japanese",
    grade: 1,
    gradeThrough: 6,
    gradeLabel: "全学年",
    kind: "tool",
    description: "ぶんを 書いて ますに 入れよう。",
    available: true,
    scale: "300字",
  },
  {
    slug: "figures",
    title: "図形",
    subject: "math",
    grade: 4,
    gradeThrough: 6,
    gradeLabel: "4〜6年生",
    kind: "figure",
    description: "面積・体積など、図形の問題にちょうせん。",
    available: false,
    scale: "1セット10問",
  },
];

/** その教科の、公開中の単元。 */
export const unitsOfSubject = (subject: Subject): QuizUnit[] =>
  quizUnits.filter((unit) => unit.available && unit.subject === subject);

/** いま単元がある教科を、units.ts の並び順で返す。画面の見出しはこれで作る。 */
export function subjectsInUse(): Subject[] {
  const seen: Subject[] = [];
  for (const unit of quizUnits) {
    if (unit.available && !seen.includes(unit.subject)) seen.push(unit.subject);
  }
  return seen;
}

/** 公開中の単元だけを、学年ごとにまとめる。 */
export function unitsByGrade(subject?: Subject): { grade: number; label: string; units: QuizUnit[] }[] {
  const groups: { grade: number; label: string; units: QuizUnit[] }[] = [];
  for (const unit of quizUnits) {
    if (!unit.available) continue;
    if (subject !== undefined && unit.subject !== subject) continue;
    const found = groups.find((g) => g.grade === unit.grade);
    if (found) found.units.push(unit);
    else groups.push({ grade: unit.grade, label: `${unit.grade}年生から`, units: [unit] });
  }
  return groups;
}

export const upcomingUnits = (): QuizUnit[] => quizUnits.filter((unit) => !unit.available);

/** 公開中の単元ぜんぶ。 */
export const availableUnits = (): QuizUnit[] => quizUnits.filter((unit) => unit.available);

/**「全学年」「3年生〜」も、表示文に依存せず開始・終了学年で判定する。 */
export function coversGrade(unit: QuizUnit, grade: number): boolean {
  return unit.grade <= grade && grade <= (unit.gradeThrough ?? unit.grade);
}

/**
 * 絞り込みに使う学年の選択肢。**単元がある学年だけを出す。**
 * 空振りする選択肢を並べると、押しても何も起きない場所が増える。
 */
export function gradesInUse(): number[] {
  const units = availableUnits();
  return [1, 2, 3, 4, 5, 6].filter((grade) => units.some((unit) => coversGrade(unit, grade)));
}

/** 絞り込みに使う種類の選択肢。単元がある種類だけ。 */
export function kindsInUse(): UnitKind[] {
  const seen: UnitKind[] = [];
  for (const unit of availableUnits()) {
    if (!seen.includes(unit.kind)) seen.push(unit.kind);
  }
  return seen;
}

/**
 * その日の1単元。**日付だけで決まる**ので、同じ日に何度開いても同じものが出る。
 *
 * ランダムにしないのは、「今日はこれ」と決まっていることに意味があるから。
 * 開くたびに変わると、選ばなくていい入口ではなく、ただのくじ引きになる。
 *
 * 日付は端末の時計で決まるので、**呼び出しは useEffect の中から行うこと。**
 * サーバー側の日付で書き出すと、日付が変わったあとも古いままになる。
 */
export function unitOfDay(date: Date): QuizUnit {
  const units = availableUnits();
  // 「その年の何日目か」ではなく通日にする。年をまたいでも並びが飛ばない
  const days = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000
  );
  return units[((days % units.length) + units.length) % units.length];
}

/** 教材の見出しと一覧で同じ登録データを使う。 */
export function lessonUnit<S extends string>(slug: S): QuizUnit & { slug: S } {
  const unit = availableUnits().find((entry) => entry.slug === slug);
  if (!unit) throw new Error(`教材が見つかりません: ${slug}`);
  return { ...unit, slug };
}
