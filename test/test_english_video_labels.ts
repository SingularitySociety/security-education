import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { iconFor, iconForLanguage } from "../packages/video/src/iconRules.ts";
import { VIDEO_LABELS } from "../packages/video/src/labels.ts";
import { dramaCues } from "../packages/video/src/subtitles.ts";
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
});

describe("drama call status", () => {
  it("speaks the course's language", () => {
    assert.equal(callStatus("phone", true, "en"), "Incoming call");
    assert.equal(callStatus("message", false, "en"), "Texting");
    assert.equal(callStatus("phone", true), "着信中");
    (["phone", "video", "message"] as const).forEach((channel) =>
      [true, false].forEach((arriving) => assert.doesNotMatch(callStatus(channel, arriving, "en"), JAPANESE)),
    );
    assert.equal(VIDEO_LABELS.en.callerLine("+1 (555) 010-0187", "Text"), "+1 (555) 010-0187 (Text)");
  });
});
