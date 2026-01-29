import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { id: string } }) {
    const { id } = params;
    return NextResponse.json({ message: `You requested resource with ID: ${id}` });
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    const { id } = params;
    return NextResponse.json({ message: `You requested to remove resource with ID: ${id}` });
}