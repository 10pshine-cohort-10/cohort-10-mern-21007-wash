const request = require("supertest");
const { expect } = require("chai");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

process.env.ACCESS_TOKEN_SECRET = "test_secret";

let app;
let mongoServer;

before(async () => {
  mongoServer = await MongoMemoryServer.create();
  process.env.MONGO_DB_URL = mongoServer.getUri();
  app = require("../index");
  await new Promise((resolve) => setTimeout(resolve, 500));
});

after(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("Auth routes", () => {
  it("rejects signup without fullName", async () => {
    const res = await request(app).post("/create-account").send({
      email: "test@example.com",
      password: "pass123",
    });
    expect(res.status).to.equal(400);
    expect(res.body.error).to.equal(true);
  });

  it("creates an account and returns a token", async () => {
    const res = await request(app).post("/create-account").send({
      fullName: "Test User",
      email: "newuser@example.com",
      password: "pass123",
    });
    expect(res.status).to.equal(200);
    expect(res.body.accessToken).to.be.a("string");
    expect(res.body.user.password).to.be.undefined;
  });

  it("rejects duplicate signup", async () => {
    await request(app).post("/create-account").send({
      fullName: "Dup",
      email: "dup@example.com",
      password: "pass123",
    });
    const res = await request(app).post("/create-account").send({
      fullName: "Dup",
      email: "dup@example.com",
      password: "pass123",
    });
    expect(res.status).to.equal(400);
  });

  it("logs in with correct credentials", async () => {
    await request(app).post("/create-account").send({
      fullName: "Login User",
      email: "login@example.com",
      password: "pass123",
    });
    const res = await request(app).post("/login").send({
      email: "login@example.com",
      password: "pass123",
    });
    expect(res.status).to.equal(200);
    expect(res.body.accessToken).to.be.a("string");
  });

  it("rejects login with wrong password", async () => {
    await request(app).post("/create-account").send({
      fullName: "Wrong Pass",
      email: "wrongpass@example.com",
      password: "pass123",
    });
    const res = await request(app).post("/login").send({
      email: "wrongpass@example.com",
      password: "wrongpassword",
    });
    expect(res.status).to.equal(400);
  });

  it("rejects requests to /get-user without a token", async () => {
    const res = await request(app).get("/get-user");
    expect(res.status).to.equal(401);
  });
});
