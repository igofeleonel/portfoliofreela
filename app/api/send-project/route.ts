import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { title, category, description } = await request.json();

    console.log("Enviado projeto por email:", {
      title,
      category,
      description,
      timestamp: new Date().toISOString(),
    });

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({
      sucess: true,
      message: "Projeto enviado por email com sucesso!",
    });
  } catch (error) {
    console.log("Erro ao enviar projeto:", error);
    return NextResponse.json(
      { success: false, message: "Erro ao enviar projeto" },
      { status: 500 },
    );
  }
}
