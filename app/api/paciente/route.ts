import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const cedula = searchParams.get("cedula");

  try {

    console.log("API:", process.env.NEXT_PUBLIC_API);
    console.log("ID_CENTRO:", process.env.NEXT_PUBLIC_ID_CENTRO);
    console.log("TYPE_ID:", process.env.NEXT_PUBLIC_TYPE_ID);
    console.log("TOKEN:", process.env.API_TOKEN);

    const url = `${process.env.NEXT_PUBLIC_API}/pacientes/getPersonByIdentifier?IdCentro=${process.env.NEXT_PUBLIC_ID_CENTRO}&Identifier=${cedula}&IdentifierTypeId=${process.env.NEXT_PUBLIC_TYPE_ID}`;

    const res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.API_TOKEN}`, 
      },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Error al consultar API externa" },
        { status: res.status }
      );
    }

    const data = await res.json();

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}