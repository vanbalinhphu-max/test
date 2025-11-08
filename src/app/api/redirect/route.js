import { NextResponse } from "next/server";

export async function GET(request) {
  const redirectUrl = 'http://localhost:3000/'

  return NextResponse.redirect(redirectUrl)
}
