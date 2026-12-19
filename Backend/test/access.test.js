const test = require("node:test");
const assert = require("node:assert/strict");
process.env.GROQ_API_KEY = "test-only";
const Report = require("../src/models/interviewReport.model");
const { generateResumePdfController } = require("../src/controllers/interview.controller");
test("PDF export only reads reports belonging to the current user", async t => {
  const lookup = t.mock.method(Report, "findOne", async () => null);
  const response = {status(code) { this.code = code; return this; }, json() {}};
  await generateResumePdfController({params:{interviewReportId:"report"}, user:{id:"owner"}}, response);
  assert.deepEqual(lookup.mock.calls[0].arguments[0], {_id:"report", user:"owner"});
  assert.equal(response.code, 404);
});
