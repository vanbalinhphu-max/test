import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    throw new Error("Đây là 1 lỗi có chủ đích được tạo ra");

    //doan code sẽ không được thực thi
    return NextResponse.json({
      message: "thanh cong",
    });
  } catch (error) {
    console.log("Loi:  ", error);

    return NextResponse.json(
      {
        message: "Da xay ra loi khi xy ly yeu cau",
        error: error.message,
        code: "API_ERROR_001",
      },
      { status: 500 }
    );
  }
}
