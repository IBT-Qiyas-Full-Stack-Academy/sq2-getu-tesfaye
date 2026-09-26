import { NextResponse } from "next/server";

const dishes = [
  {
    id: "1",
    name: "Doro Wat",
    price: 350,
    category: "Special",
  },
  {
    id: "2",
    name: "Tibs",
    price: 320,
    category: "Special",
  },
  {
    id: "3",
    name: "Shiro Wat",
    price: 180,
    category: "Special",
  },
];

export async function GET() {
  return NextResponse.json(dishes);
}