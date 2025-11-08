import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const { slug } = await params;

    return NextResponse.json(
      {
        message: `Ban dang xem tai lieu tai duong dan :/blog/${slug.join('/')}`,
        slug: slug
      }
    )
}

// [[...slug]]: có thể không cần slug thì url /blog vẫn hoạt động
// [...slug]: bắt buộc phải có slug
