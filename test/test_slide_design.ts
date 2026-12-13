import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ICON_NAMES, iconFor } from "../packages/video/src/iconRules.ts";
import { tint } from "../packages/video/src/theme.ts";

describe("iconFor", () => {
  it("pictures each line by its words", () => {
    const cases: [string, string][] = [
      ["スマホや家の電話：知らない番号から、警察を名乗る", "police"],
      ["銀行の代表番号や取引店に、自分でかけ直して確かめる", "bank"],
      ["パスワードを変え、見覚えのない端末をすべてログアウト", "key"],
      ["パソコンのブラウザ：「ウイルスに感染」の警告画面", "warning"],
      ["スマホにSMSが届く", "message"],
      ["パソコンにメールが届く", "mail"],
      ["手を止めて、息子に聞く", "stop"],
      ["表示された番号には、電話しない", "stop"],
      ["店のQRコードの上に別のシールが貼られ", "qr"],
    ];
    cases.forEach(([text, icon]) => assert.equal(iconFor(text), icon, text));
  });

  it("takes the first text that matches, so a short label beats its longer detail", () => {
    assert.equal(iconFor("電話をかけそうになる", "かけると、お金を求められる"), "phone");
    assert.equal(iconFor("ブラウザ", "電話"), "computer");
    assert.equal(iconFor("急かすこと", "銀行の口座"), "bank");
    assert.equal(iconFor(), "shield");
  });

  it("falls back to the shield for empty or unmatched text", () => {
    assert.equal(iconFor(""), "shield");
    assert.equal(iconFor("急かすこと"), "shield");
  });

  it("only ever returns an icon that is drawn", () => {
    ["", "電話", "銀行", "ウイルス", "abc", "通知", "公式"].forEach((text) =>
      assert.ok(ICON_NAMES.includes(iconFor(text)), text),
    );
  });
});

describe("tint", () => {
  it("turns #rrggbb into rgba at the given opacity", () => {
    assert.equal(tint("#2563eb", 0.5), "rgba(37, 99, 235, 0.5)");
    assert.equal(tint("#FFFFFF", 0), "rgba(255, 255, 255, 0)");
  });

  it("refuses colours it cannot read", () => {
    ["", "#fff", "red", "#12345g", "2563eb", "#2563eb00"].forEach((value) =>
      assert.throws(() => tint(value, 1), /#rrggbb/, value),
    );
  });
});
