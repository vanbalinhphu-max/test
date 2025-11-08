import { NextResponse } from "next/server";
import { headers } from "next/headers";

//Cách 1
// export async function GET(request) {
//   const data = {
//     message: "Day la pahn hoi json (cach 1)",
//     version: "letdiv 1.0",
//     date: new Date().toISOString()
//   }
  
//  //cách 1: truyền trực tiếp headers trong init object
//   return new NextResponse(JSON.stringify(data), {
//     status: 200,
//     headers: {
//       'Content-Type': 'application/json',
//       'X-Custom-Header': 'Hello from nextJS api',
//       'Cache-Control': 'no-store'
//     }
//   })
// }


//Cách 2
export async function GET(request) {
  const data = {
    message: "Day la pahn hoi json (cach 2)",
    version: "letdiv 1.0",
    date: new Date().toISOString()
  }
  
  //Casch 2: tạo response mặc định
  const response = NextResponse.json(data, { status: 200 });

  response.headers.set('X-Custom-Header', 'Hello from nextJS api')
  response.headers.set('Cache-Control', 'no-store')

  return response;
}

// const response = {
//   headers: {
//     name: 'hello'
//   }
// }

// response.headers.name = 'hehehe'

// const response = {
//   headers: {
//     name: 'hehehe',
//   }
// }