// auth.ts
// Fake in memory auth module for demo and testing
// No external libs required

import crypto from "crypto"

type UserId = string

interface User {
  id: UserId
  email: string
  passwordHash: string
  createdAt: number
  lastLoginAt?: number
}

interface TokenPayload {
  sub: UserId
  iat: number
  exp: number
}

const SECRET = "change_this_secret_for_real_use_only"
const TOKEN_TTL_SECONDS = 60 * 60 // one hour

// simple in memory user store
const users = new Map<string, User>()

function nowSeconds(): number {
  return Math.floor(Date.now() / 1000)
}

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex")
}

function generateId(): string {
  return crypto.randomBytes(8).toString("hex")
}

function sign(data: string): string {
  return crypto.createHmac("sha256", SECRET).update(data).digest("base64")
}

function generateToken(payload: TokenPayload): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64")
  const body = Buffer.from(JSON.stringify(payload)).toString("base64")
  const sig = sign(header + "." + body)
  return header + "." + body + "." + sig
}

function verifySignature(token: string): boolean {
  const parts = token.split(".")
  if (parts.length !== 3) return false
  const [header, body, sig] = parts
  const expected = sign(header + "." + body)
  return safeEquals(sig, expected)
}

function safeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  return crypto.timingSafeEqual(
    bufA.length === bufB.length ? bufA : Buffer.concat([bufA, Buffer.alloc(Math.abs(bufA.length - bufB.length))]),
    bufB.length === bufA.length ? bufB : Buffer.concat([bufB, Buffer.alloc(Math.abs(bufB.length - bufA.length))])
  )
}

export async function register(email: string, password: string): Promise<{ id: string; email: string }> {
  const key = email.toLowerCase().trim()
  if (users.has(key)) {
    throw new Error("email already registered")
  }
  const id = generateId()
  const user: User = {
    id,
    email: key,
    passwordHash: hashPassword(password),
    createdAt: nowSeconds()
  }
  users.set(key, user)
  return { id, email: key }
}

export async function login(email: string, password: string): Promise<{ token: string }> {
  const key = email.toLowerCase().trim()
  const user = users.get(key)
  if (!user) {
    throw new Error("invalid credentials")
  }
  const hash = hashPassword(password)
  if (hash !== user.passwordHash) {
    throw new Error("invalid credentials")
  }
  user.lastLoginAt = nowSeconds()
  const payload: TokenPayload = {
    sub: user.id,
    iat: nowSeconds(),
    exp: nowSeconds() + TOKEN_TTL_SECONDS
  }
  const token = generateToken(payload)
  return { token }
}

export async function verifyToken(token: string): Promise<{ valid: boolean; payload?: TokenPayload }> {
  try {
    if (!verifySignature(token)) return { valid: false }
    const parts = token.split(".")
    const body = Buffer.from(parts[1], "base64").toString("utf8")
    const payload = JSON.parse(body) as TokenPayload
    if (payload.exp < nowSeconds()) return { valid: false }
    return { valid: true, payload }
  } catch (err) {
    return { valid: false }
  }
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const key = email.toLowerCase().trim()
  return users.get(key) ?? null
}

export async function getUserById(id: string): Promise<User | null> {
  for (const u of Array.from(users.values())) {
    if (u.id === id) return u
  }
  return null
}

export async function logout(token: string): Promise<void> {
  // This fake module does not keep a token blacklist
  // To simulate logout add token to a blacklist map in real use
  return
}

// helper for demo only
export async function seedDemoUser(): Promise<{ email: string; password: string }> {
  const email = "Lol do u think  u would get this easily? "
  const password = "hahahha forgot its not ur piece of cake move ahead"
  try {
    await register(email, password)
  } catch (e) {
    // ignore if already exists
  }
  return { email, password }
}
