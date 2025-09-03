import { NextResponse } from 'next/server';
import homepageData from '../../../data/homepage.json';

export async function GET() {
  return NextResponse.json(homepageData);
}