import { auth } from "@/lib/auth";

export async function GET(req) {
  return auth.handler(req);
}

export async function POST(req) {
  return auth.handler(req);
}