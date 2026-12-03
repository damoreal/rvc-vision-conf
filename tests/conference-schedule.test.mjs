import assert from "node:assert/strict";
import { test } from "node:test";
import { conferenceSchedule, totalConferenceSessions } from "../src/lib/conferenceSchedule.ts";

test("Saturday December 12th has three sessions at 9am, 1pm and 4pm", () => {
  const saturday = conferenceSchedule.find((day) => day.id === "saturday");
  assert.ok(saturday);
  assert.equal(saturday.dayCount, 1);
  assert.equal(saturday.sessions.length, 3);
  assert.deepEqual(saturday.sessions.map((session) => session.time), ["9:00 AM", "1:00 PM", "4:00 PM"]);
});

test("the five-day conference has nine sessions", () => {
  assert.equal(conferenceSchedule.reduce((total, day) => total + day.dayCount, 0), 5);
  assert.equal(totalConferenceSessions, 9);
});