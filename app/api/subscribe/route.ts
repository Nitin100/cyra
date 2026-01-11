import { NextResponse } from "next/server";
 

export async function POST(req: Request) {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
    const body = await req.json();
    
    const response = await fetch(`${API_URL}/escrowpay/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json",
            "apiToken": `${API_KEY}`,
          },
        body: JSON.stringify(body.bookingData),
      });
  
        const dataresult = await response.json(); 
    return NextResponse.json({ message: "Subscribed Successfull!", data: dataresult });
  } catch (errorss) {
    return NextResponse.json({ error: JSON.stringify(errorss) }, { status: 400 });
  }
}

