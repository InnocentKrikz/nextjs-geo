import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  console.log(true);
  //@ts-ignore
  const country = request.geo?.country;
  //@ts-ignore
  const city = request.geo?.citya;
  console.log(country, city);
  // Tailor content based on location here
}
