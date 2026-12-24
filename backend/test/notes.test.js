const request = require("supertest");
const { expect } = require("chai");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

process.env.ACCESS_TOKEN_SECRET = "test_secret";

let app;
let mongoServer;
let token;

before(async () => {
  mongoServer = await MongoMemoryServer.create();
  process.env.MONGO_DB_URL = mongoServer.getUri();
  app = require("../index");
  await new Promise((resolve) => setTimeout(resolve, 500));

  const signup = await request(app).post("/create-account").send({
    fullName: "Note Tester",
    email: "notetester@example.com",
    password: "pass123",
  });
  token = signup.body.accessToken;
});

after(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("Notes routes", () => {
  let noteId;

  it("rejects adding a note without a title", async () => {
    const res = await request(app)
      .post("/add-note")
      .set("Authorization", `Bearer ${token}`)
      .send({ content: "no title here" });
    expect(res.status).to.equal(400);
  });

  it("creates a note", async () => {
    const res = await request(app)
      .post("/add-note")
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Test Note", content: "Some content", tags: ["work"] });
    expect(res.status).to.equal(200);
    expect(res.body.note.title).to.equal("Test Note");
    noteId = res.body.note._id;
  });

  it("fetches all notes for the user", async () => {
    const res = await request(app)
      .get("/get-all-notes")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).to.equal(200);
    expect(res.body.notes).to.be.an("array").with.length.greaterThan(0);
  });

  it("edits a note", async () => {
    const res = await request(app)
      .put("/edit-note")
      .set("Authorization", `Bearer ${token}`)
      .send({ noteId, title: "Updated Title" });
    expect(res.status).to.equal(200);
    expect(res.body.note.title).to.equal("Updated Title");
  });

  it("pins a note", async () => {
    const res = await request(app)
      .put(`/update-note-isPinned/${noteId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ isPinned: true });
    expect(res.status).to.equal(200);
    expect(res.body.note.isPinned).to.equal(true);
  });

  it("searches notes", async () => {
    const res = await request(app)
      .get("/search-notes")
      .query({ query: "Updated" })
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).to.equal(200);
    expect(res.body.notes.length).to.be.greaterThan(0);
  });

  it("deletes a note", async () => {
    const res = await request(app)
      .delete(`/delete-note/${noteId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).to.equal(200);
  });

  it("404s on deleting a note that no longer exists", async () => {
    const res = await request(app)
      .delete(`/delete-note/${noteId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).to.equal(404);
  });

  it("rejects access without a token", async () => {
    const res = await request(app).get("/get-all-notes");
    expect(res.status).to.equal(401);
  });
});
