import { expect } from "chai";
import { initializeTestDb, getToken, insertTestUser } from "./helper/test.js";

const testUser = { email: "foo2@test.com", password: "password123" };
const dbUser = { email: "foo@foo.com", password: "password123" };
let token = null;

  before(() => {
    initializeTestDb();
    console.log('database initialized')
    token = getToken(dbUser.email);
  });

describe("Testing user management", () => {
  before(async () => {
    await insertTestUser(testUser);
    console.log('insertTestUserCalled')
  });
});

describe("Testing basic database functinality", () => {
  let token = null;



  it("should get all tasks", async () => {
    const response = await fetch("http://localhost:3001/");
    const data = await response.json();
    expect(response.status).to.equal(200);
    expect(data).to.be.an("array").that.is.not.empty;
    expect(data[0]).to.include.all.keys(["id", "description"]);
  });

  it("should create a new task", async () => {
    const newTask = { description: "Test task" };
    const response = await fetch("http://localhost:3001/create", {
      method: "post",
      headers: {
  "Content-Type": "application/json",
  "Authorization": `Bearer ${token}`
},
body: JSON.stringify({ task: newTask }),
    });
    const data = await response.json();
    expect(response.status).to.equal(201);
    expect(data).to.include.all.keys(["id","description"]);
    expect(data.description).to.equal(newTask.description);
  });

it("should delete task", async () => {
  const response = await fetch("http://localhost:3001/delete/1", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    }
  });

  const data = await response.json();

  expect(response.status).to.equal(200);
  expect(data).to.include.all.keys("id");
});


  it("should not create a new task without description", async () => {
    const response = await fetch("http://localhost:3001/create", {
      method: "post",
      headers: {
  "Content-Type": "application/json",
  "Authorization": `Bearer ${token}`
}
,
      body: JSON.stringify({ task: null })
    });
    const data = await response.json();
    expect(response.status).to.equal(400);
    expect(data).to.include.all.keys(["error"]);
  });
});

describe("Testing user management", () => {
  const user = testUser;

  it("should sign up a new user", async () => {
    const newUser = { email: "foo@test.com", password: "password123" };
    const response = await fetch("http://localhost:3001/user/signup", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: newUser })
    });
    const data = await response.json();
    expect(response.status).to.equal(201);
    expect(data).to.include.all.keys(["id", "email"]);
    expect(data.email).to.equal(newUser.email);
  });

  it("should sign up test user", async () => {
    const response = await fetch("http://localhost:3001/user/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user })
    });
    const data = await response.json();
    expect(response.status).to.equal(201);
    expect(data).to.include.all.keys(["id", "email"]);
    expect(data.email).to.equal(user.email);
  });

  it("should log in", async () => {
    const response = await fetch("http://localhost:3001/user/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user })
    });
    const data = await response.json();
    expect(response.status).to.equal(200);
    expect(data).to.include.all.keys(["id", "email", "token"]);
    expect(data.email).to.equal(user.email);
  });
});
