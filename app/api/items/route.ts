import { NextResponse } from "next/server";

const API_URL = "https://68ed94b5df2025af78008d4a.mockapi.io/items"

export async function GET() {
    const res = await fetch(API_URL);
    const data = await res.json();
    return NextResponse.json(data); 
}