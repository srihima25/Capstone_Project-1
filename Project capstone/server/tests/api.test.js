import test from 'node:test';
import assert from 'node:assert/strict';
import { server } from '../server.js';

const baseUrl = 'http://localhost:4000';

test.after(() => server.close());

test('demo login works without signup', async () => {
  const response = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'user@example.com',
      password: 'demo123'
    })
  });

  assert.equal(response.status, 200, 'demo login should succeed with seeded credentials');
  const body = await response.json();
  assert.equal(body.user.email, 'user@example.com');
  assert.ok(body.token, 'demo login should return a JWT token');
});

test('signup, login and application creation flow works', async () => {
  const email = `user${Date.now()}@example.com`;

  const signupResponse = await fetch(`${baseUrl}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Test User',
      email,
      password: 'secret123'
    })
  });

  assert.equal(signupResponse.status, 201, 'signup should succeed with 201');
  const signupBody = await signupResponse.json();
  assert.ok(signupBody.token, 'signup should return a JWT token');
  assert.equal(signupBody.user.email, email);

  const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email,
      password: 'secret123'
    })
  });

  assert.equal(loginResponse.status, 200, 'login should succeed with 200');
  const loginBody = await loginResponse.json();
  assert.ok(loginBody.token, 'login should return a JWT token');

  const applicationResponse = await fetch(`${baseUrl}/api/applications`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${loginBody.token}`
    },
    body: JSON.stringify({
      applicantName: 'Prasanna R',
      age: 31,
      monthlyIncome: 75000,
      creditScore: 784,
      loanAmount: 850000,
      debtToIncome: 28,
      riskScore: 72,
      riskLevel: 'Low Risk',
      status: 'Approved'
    })
  });

  assert.equal(applicationResponse.status, 201, 'application create should succeed with 201');
  const applicationBody = await applicationResponse.json();
  assert.equal(applicationBody.applicantName, 'Prasanna R');
  assert.ok(applicationBody.id);
});
