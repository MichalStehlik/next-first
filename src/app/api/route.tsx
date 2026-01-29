/*
export async function GET() {
    return new Response('Hello, this is the API route response!');
}
    */

import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({ message: 'Hello, this is the API route response!' });
}

export async function POST(request: Request) {
    const data = await request.json();
    return NextResponse.json({ receivedData: data });
}