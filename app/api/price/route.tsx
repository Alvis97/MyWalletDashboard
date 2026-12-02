import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
      try{
        const url = new URL(request.url);
        const ids = url.searchParams.get("ids");

        if (!ids) {
          return NextResponse.json({ error: "Ids is missing"}, { status: 400})
        }

        const priceUrl = `https://api.jup.ag/price/v3/?ids=${ids}`

        const response = await fetch(priceUrl);

        if (!response.ok) {
           throw new Error(`Jupiter response failed: ${response.status}`);
        }

        const data = await response.json();

        console.log("Data: ", data);
        return NextResponse.json(data);
      } catch(err) {
        console.error("API /price error: ", err);
        return NextResponse.json({ error: "Error fetching price" }, { status: 500 })
      }

}