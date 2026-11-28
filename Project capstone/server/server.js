import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'credit-lens-dev-secret';

app.use(cors());
app.use(express.json());

const users = [
  {
    id: 'demo-user-1',
    name: 'Demo User',
    email: 'user@example.com',
    password: bcrypt.hashSync('demo123', 10),
    createdAt: new Date().toISOString()
  }
];
const applications = [];

const createToken = (user) => jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'CreditLens backend is running' });
});

app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }

  const existingUser = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    return res.status(409).json({ message: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = {
    id: uuidv4(),
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);

  const userResponse = { id: newUser.id, name: newUser.name, email: newUser.email };
  const token = createToken(newUser);

  return res.status(201).json({ user: userResponse, token });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = users.find((entry) => entry.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = createToken(user);
  return res.json({ user: { id: user.id, name: user.name, email: user.email }, token });
});

app.get('/api/applications', authMiddleware, (req, res) => {
  const userApplications = applications.filter((application) => application.userId === req.user.id);
  res.json(userApplications);
});

app.post('/api/applications', authMiddleware, (req, res) => {
  const { applicantName, age, monthlyIncome, creditScore, loanAmount, loanType, debtToIncome, riskScore, riskLevel, defaultProbability, recommendation, status } = req.body || {};

  if (!applicantName || !age || !monthlyIncome || !creditScore || !loanAmount) {
    return res.status(400).json({ message: 'Applicant name, age, monthly income, credit score and loan amount are required' });
  }

  const newApplication = {
    id: uuidv4(),
    userId: req.user.id,
    applicantName,
    age,
    monthlyIncome,
    creditScore,
    loanAmount,
    loanType: loanType || 'personal',
    debtToIncome,
    riskScore,
    riskLevel,
    defaultProbability,
    recommendation,
    status,
    createdAt: new Date().toISOString()
  };

  applications.push(newApplication);
  return res.status(201).json(newApplication);
});

const server = app.listen(port, () => {
  console.log(`CreditLens backend running on http://localhost:${port}`);
});

export { app, server };
