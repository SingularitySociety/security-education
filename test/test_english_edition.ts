import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  courseLanguage,
  courses,
  ENGLISH_COURSE_PREFIX,
  ENGLISH_VIDEO_TAG,
  englishCourses,
  findVideoCourse,
  isSafeReleaseTag,
  selectCourses,
  subtitleFileName,
  VIDEO_RELEASE_TAG,
  videoCourses,
  videoUrl,
} from "../packages/course/src/index.ts";
import { englishSentences } from "../packages/video/src/englishText.ts";
import { englishDramas, findDrama } from "../packages/video/src/dramas/index.ts";
import { ENGLISH_MAX_CUE_CHARS } from "../packages/video/src/englishText.ts";
import { senderOf } from "../packages/video/src/drama.ts";
import { VIDEO_LABELS } from "../packages/video/src/labels.ts";

describe("courseLanguage", () => {
  it("reads English only from the en- prefix", () => {
    assert.equal(courseLanguage("en-smishing"), "en");
    assert.equal(courseLanguage("smishing"), "ja");
    assert.equal(courseLanguage(""), "ja");
    assert.equal(courseLanguage("english"), "ja");
    assert.equal(courseLanguage("EN-smishing"), "ja");
  });

  it("matches the list each course is in", () => {
    courses.forEach((course) => assert.equal(courseLanguage(course.id), "ja", course.id));
    englishCourses.forEach((course) => assert.equal(courseLanguage(course.id), "en", course.id));
  });

  it("gives every English course a Japanese original", () => {
    englishCourses.forEach((course) => {
      const original = course.id.slice(ENGLISH_COURSE_PREFIX.length);
      assert.ok(
        courses.some((japanese) => japanese.id === original),
        course.id,
      );
    });
  });

  it("keeps every video course id unique", () => {
    assert.equal(new Set(videoCourses.map((course) => course.id)).size, videoCourses.length);
  });
});

describe("English video addresses", () => {
  it("puts English videos and subtitles under their own tag", () => {
    assert.ok(isSafeReleaseTag(ENGLISH_VIDEO_TAG));
    assert.notEqual(ENGLISH_VIDEO_TAG, VIDEO_RELEASE_TAG);
    assert.equal(videoUrl("en-smishing"), `https://security-videos.receptron.org/${ENGLISH_VIDEO_TAG}/en-smishing.mp4`);
    assert.equal(subtitleFileName("en-smishing", "vtt"), `subtitles/${ENGLISH_VIDEO_TAG}/en-smishing.vtt`);
    assert.equal(videoUrl("smishing"), `https://security-videos.receptron.org/${VIDEO_RELEASE_TAG}/smishing.mp4`);
  });

  it("finds courses of both languages for the video", () => {
    assert.equal(findVideoCourse("en-smishing")?.id, "en-smishing");
    assert.equal(findVideoCourse("smishing")?.id, "smishing");
    assert.equal(findVideoCourse("en-nothing"), undefined);
  });
});

describe("selectCourses", () => {
  const a = { id: "a", title: "", summary: "", scenes: [], questionPool: [] };
  const b = { ...a, id: "b" };
  const enA = { ...a, id: "en-a" };

  it("uses the defaults when nothing is named", () => {
    assert.deepEqual(selectCourses([], [a, b], [a, b, enA]), [a, b]);
  });

  it("returns exactly the named courses, English ones included", () => {
    assert.deepEqual(selectCourses(["en-a"], [a, b], [a, b, enA]), [enA]);
    assert.deepEqual(selectCourses(["b", "a"], [a, b], [a, b, enA]), [a, b]);
  });

  it("stops on an id it does not know", () => {
    assert.throws(() => selectCourses(["a", "zzz"], [a], [a]), /Unknown course id: zzz/);
    assert.throws(() => selectCourses([""], [a], [a]), /Unknown course id/);
  });
});

// English words run longer than Japanese, so an English slide holds fewer items and shorter ones to stay on screen.
const ENGLISH_MAX_ITEMS_PER_SLIDE = 5;
const ENGLISH_MAX_POINT_CHARS = 60;

describe("English slides fit on screen", () => {
  englishCourses.forEach((course) => {
    it(`${course.id}: at most ${ENGLISH_MAX_ITEMS_PER_SLIDE} short points or steps a slide`, () => {
      course.scenes.forEach((scene) => {
        const items =
          scene.kind === "points"
            ? scene.points
            : scene.kind === "flow"
              ? scene.steps.flatMap((step) => [step.label, step.detail])
              : [];
        const itemCount = scene.kind === "flow" ? scene.steps.length : items.length;
        assert.ok(itemCount <= ENGLISH_MAX_ITEMS_PER_SLIDE, `${scene.id}: ${itemCount}`);
        items.forEach((item) => assert.ok(item.length <= ENGLISH_MAX_POINT_CHARS, `${scene.id}: ${item}`));
      });
    });
  });
});

describe("English narration splits into sentences where a reader would", () => {
  it("does not split inside a web address or a dollar amount", () => {
    assert.deepEqual(englishSentences("Go to ReportFraud.ftc.gov. It costs $2.50 a month."), [
      "Go to ReportFraud.ftc.gov.",
      "It costs $2.50 a month.",
    ]);
  });

  it("would split after an abbreviation, so narration spells those out", () => {
    assert.deepEqual(englishSentences("Ask Dr. Lee."), ["Ask Dr.", "Lee."]);
    englishCourses.forEach((course) =>
      course.scenes.forEach((scene) =>
        assert.doesNotMatch(scene.narration, /\b(?:Dr|Mr|Mrs|Ms|St|e\.g|i\.e|etc|U\.S)\.\s/, scene.id),
      ),
    );
  });
});

// Measured on rendered frames: at the caption size, two lines hold about this much English text.
const ENGLISH_MAX_MESSAGE_CHARS = 64;
const ENGLISH_MAX_SPOKEN_CAPTION_CHARS = 120;

describe("English drama captions fit on screen", () => {
  englishDramas.forEach((drama) => {
    it(`${drama.courseId}: a message fits on one line under its sender, a spoken line on two`, () => {
      const sender = senderOf(drama);
      drama.lines.forEach((line) => {
        const actor = drama.actors.find((candidate) => candidate.id === line.speaker);
        assert.ok(actor, line.speaker);
        const isMessage = drama.channel === "message" && actor.id === sender?.id;
        if (isMessage) assert.ok(line.text.length <= ENGLISH_MAX_MESSAGE_CHARS, line.text);
        else assert.ok(`${actor.label} ${line.text}`.length <= ENGLISH_MAX_SPOKEN_CAPTION_CHARS, line.text);
      });
    });
  });

  englishDramas.forEach((drama) => {
    it(`${drama.courseId}: every line fits one subtitle cue under a short caption name`, () => {
      drama.actors.forEach((actor) => assert.ok(actor.captionName, actor.id));
      drama.lines.forEach((line) => {
        const actor = drama.actors.find((candidate) => candidate.id === line.speaker);
        const cue = `${actor?.captionName ?? ""}: ${line.text}`;
        assert.ok(cue.length <= ENGLISH_MAX_CUE_CHARS, cue);
      });
    });
  });

  it("gives every English course a drama when its Japanese original has one", () => {
    englishCourses.forEach((course) => {
      const original = course.id.slice(ENGLISH_COURSE_PREFIX.length);
      if (findDrama(original)) assert.ok(findDrama(course.id), course.id);
    });
  });

  it("lets an English message bubble take the full width, and keeps the Japanese one as published", () => {
    assert.equal(VIDEO_LABELS.en.messageMaxWidth, "100%");
    assert.equal(VIDEO_LABELS.ja.messageMaxWidth, "78%");
  });
});
