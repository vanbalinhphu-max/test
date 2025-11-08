import { NextResponse } from "next/server";

export async function GET(request) {
  const response = NextResponse.json({ message: 'Cookie da thiet lap'});
  response.cookies.set('accessToken', 'Hello nextjs', { path: '/', maxAge: 60 * 60 * 24}) //cookie sẽ hết hạn trong 1 ngày

  return response;
}

export async function DELETE(params) {
  const response = NextResponse.json({ message: 'Cookie da duoc xoa'});
  response.cookies.delete('accessToken');

  return response;
}