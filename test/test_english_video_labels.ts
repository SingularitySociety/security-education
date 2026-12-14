import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { iconFor, iconForLanguage } from "../packages/video/src/iconRules.ts";
import { VIDEO_LABELS } from "../packages/video/src/labels.ts";
import { dramaCues, ENGLISH_READING_CHARS_PER_SECOND } from "../packages/video/src/subtitles.ts";
import { callStatus } from "../packages/video/src/drama.ts";

const JAPANESE = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;

describe("English icons", () => {
  it("matches whole English words", () => {
    assert.equal(iconForLanguage("en", "Call the number"), "phone");
    assert.equal(iconForLanguage("en", "Call the bank"), "bank");
    assert.equal(iconForLanguage("en", "Pay with gift cards"), "card");
    assert.equal(iconForLanguage("en", "A deputy says there is a warrant"), "police");
    assert.equal(iconForLanguage("en", "Do not tap the link"), "stop");
    assert.equal(iconForLanguage("en", "It costs $4.95"), "money");
  });

  it("does not match a word inside another word", () => {
    assert.equal(iconForLanguage("en", "What will happen"), "shield");
    assert.equal(iconForLanguage("en", "Passwords"), "key");
    assert.equal(iconForLanguage("en", "Scalls"), "shield");
  });

  it("leaves Japanese matching unchanged, and ignores English words there", () => {
    assert.equal(iconFor("電話をかける"), "phone");
    assert.equal(iconForLanguage("ja", "電話をかける"), "phone");
    assert.equal(iconForLanguage("ja", "App Store で探す"), "shield");
    assert.equal(iconForLanguage("en", "電話をかける"), "shield");
  });

  it("falls back to the shield", () => {
    assert.equal(iconForLanguage("en"), "shield");
    assert.equal(iconForLanguage("en", ""), "shield");
  });
});

describe("video labels", () => {
  it("has no Japanese in the English labels", () => {
    const { messageFrom, ...rest } = VIDEO_LABELS.en;
    assert.doesNotMatch(JSON.stringify(rest), JAPANESE);
    assert.doesNotMatch(messageFrom("Sender"), JAPANESE);
  });

  it("names the speaker with each language's separator", () => {
    const manifest = {
      durationSeconds: 1,
      stopSeconds: 1,
      tracks: {},
      lines: [{ speaker: "a", text: "Hi.", startSeconds: 0, endSeconds: 1, audio: "x" }],
      narration: [],
    };
    const english = dramaCues(manifest, { a: "Caller" }, "en");
    assert.equal(english[0]?.text, "Caller: Hi.");
    const japanese = dramaCues(manifest, { a: "相手" });
    assert.equal(japanese[0]?.text, "相手：Hi.");
  });

  const longLine = (text: string) => ({
    durationSeconds: 10,
    stopSeconds: 10,
    tracks: {},
    lines: [{ speaker: "a", text, startSeconds: 0, endSeconds: 8, audio: "x" }],
    narration: [],
  });

  const twoLines = {
    durationSeconds: 10,
    stopSeconds: 10,
    tracks: {},
    lines: [
      {
        speaker: "a",
        text: "Ma'am, stay calm. You missed your jury duty summons last month.",
        startSeconds: 1,
        endSeconds: 4,
        audio: "x",
      },
      { speaker: "b", text: "Yes.", startSeconds: 4.5, endSeconds: 4.8, audio: "y" },
      { speaker: "a", text: "Okay.", startSeconds: 5.6, endSeconds: 5.9, audio: "z" },
    ],
    narration: [{ text: "Hang up.", reading: "Hang up.", startSeconds: 6.1, endSeconds: 7 }],
  };

  it("gives each English line exactly one cue, never split by time", () => {
    const cues = dramaCues(twoLines, { a: "Caller", b: "Linda" }, "en");
    assert.deepEqual(
      cues.slice(0, 3).map((cue) => cue.text),
      ["Caller: Ma'am, stay calm. You missed your jury duty summons last month.", "Linda: Yes.", "Caller: Okay."],
    );
    assert.equal(cues[0]?.startSeconds, 1);
    assert.equal(cues[0]?.endSeconds, 4.5);
  });

  it("keeps a short line up into the pause after it, at a readable pace, but never past the next line", () => {
    const cues = dramaCues(twoLines, { a: "Caller", b: "Linda" }, "en");
    assert.ok(
      Math.abs((cues[1]?.endSeconds ?? 0) - (4.5 + "Linda: Yes.".length / ENGLISH_READING_CHARS_PER_SECOND)) < 1e-9,
    );
    assert.equal(cues[2]?.endSeconds, 6.1);
    cues.slice(1).forEach((cue, index) => assert.ok((cues[index]?.endSeconds ?? 0) <= cue.startSeconds, cue.text));
  });

  it("stops on an English line too long for one cue, instead of splitting it", () => {
    const long = { ...twoLines, lines: [{ ...twoLines.lines[0], text: "word ".repeat(30).trim() }] };
    assert.throws(() => dramaCues(long, { a: "Caller" }, "en"), /too long for one subtitle/);
  });

  it("keeps Japanese drama cues as published, with the name timed as part of the line", () => {
    const text = "今日中に保釈金を払わないと、警察があなたの家に行くことになります。いいですね。";
    const cues = dramaCues(longLine(text), { a: "警察官を名乗る相手" });
    assert.equal(cues.map((cue) => cue.text).join(""), `警察官を名乗る相手：${text}`);
    const totalChars = cues.reduce((sum, cue) => sum + [...cue.text].length, 0);
    cues.forEach((cue) =>
      assert.ok(Math.abs(cue.endSeconds - cue.startSeconds - (8 * [...cue.text].length) / totalChars) < 1e-9, cue.text),
    );
  });
});

describe("drama call status", () => {
  it("speaks the course's language", () => {
    assert.equal(callStatus("phone", true, "en"), "Incoming call");
    assert.equal(callStatus("message", false, "en"), "Texting");
    assert.equal(callStatus("phone", true), "着信中");
    (["phone", "video", "message"] as const).forEach((channel) =>
      [true, false].forEach((arriving) => assert.doesNotMatch(callStatus(channel, arriving, "en"), JAPANESE)),
    );
    assert.equal(VIDEO_LABELS.en.callerLine("(202) 555-0187", "Text"), "(202) 555-0187 (Text)");
  });
});
