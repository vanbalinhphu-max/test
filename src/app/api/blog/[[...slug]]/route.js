import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const { slug } = await params;

  if(slug && slug.length > 0) {
    return NextResponse.json(
      {
        message: `Ban dang xem bai viet blog tai duong dan :/blog/${slug.join('/')}`,
        slug: slug
      }
    )
  } else {
    return NextResponse.json({
      message: `Ban dang xem bai viet blog tai duong dan :/blog`,
      slug: []
    })
  }
}

// [[...slug]]: có thể không cần slug thì url /blog vẫn hoạt động
// [...slug]: bắt buộc phải có slug
