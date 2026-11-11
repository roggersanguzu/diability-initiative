import { NextResponse } from "next/server";
import { isAdmin, hashPassword } from "@/lib/auth";
import { getDatabase } from "@/lib/db";
import { sameOrigin } from "@/lib/request-security";
export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
  try {
    if (!(await isAdmin())) return NextResponse.json({ error: "Only the main administrator can manage accounts." }, { status: 403 });
    const body = await request.json().catch(() => null);
    if (!body || typeof body.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) || body.email.length > 254) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
    const email = body.email.trim().toLowerCase();
    if (email === process.env.ADMIN_EMAIL?.trim().toLowerCase()) return NextResponse.json({ error: "The main account cannot be changed here." }, { status: 400 });
    const db = await getDatabase();
    if (!db) throw Error();
    if (body.action === "delete") {
      const result = await db.collection("account_managers").deleteOne({email});
      if (!result.deletedCount) return NextResponse.json({error:"Account not found."},{status:404});
    } else if (body.action === "update") {
      if (typeof body.name !== "string" || !body.name.trim() || body.name.length > 100) return NextResponse.json({error:"Enter a name of up to 100 characters."},{status:400});
      if (body.password && (typeof body.password !== "string" || body.password.length < 12 || body.password.length > 256)) return NextResponse.json({error:"Use a password of 12–256 characters."},{status:400});
      const result = await db.collection("account_managers").updateOne({email},{$set:{name:body.name.trim(),...(body.password?{...hashPassword(body.password),passwordChangedAt:Date.now()}:{}),updatedAt:new Date().toISOString()}});
      if (!result.matchedCount) return NextResponse.json({error:"Account not found."},{status:404});
    } else if (body.action === "toggle") {
      if (typeof body.active !== "boolean") return NextResponse.json({ error: "Invalid account status." }, { status: 400 });
      await db.collection("account_managers").updateOne({ email }, { $set: { active: body.active } });
    } else if (!body.action || body.action === "create") {
      if (typeof body.name !== "string" || !body.name.trim() || body.name.length > 100 || typeof body.password !== "string" || body.password.length < 12 || body.password.length > 256) return NextResponse.json({ error: "Enter a name and a password of 12-256 characters." }, { status: 400 });
      await db.collection("account_managers").createIndex({ email: 1 }, { unique: true });
      if (await db.collection("account_managers").findOne({ email })) return NextResponse.json({ error: "This account already exists." }, { status: 409 });
      await db.collection("account_managers").insertOne({ email, name: body.name.trim(), ...hashPassword(body.password), active: true, role: "manager", createdAt: new Date().toISOString() });
    } else return NextResponse.json({error:"Invalid account action."},{status:400});
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "Unable to manage the account. Check the database connection." }, { status: 503 }); }
}
