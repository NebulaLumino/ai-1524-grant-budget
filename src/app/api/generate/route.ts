import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const { grantName, fundingAmount, grantType, projectDuration, organizationType, focusArea, personnel, equipment, supplies, travel, subcontracts, indirectCosts, costShare, year } = await req.json();

    const prompt = `You are an expert grant writer and financial planner specializing in federal, state, and foundation grants. Generate a comprehensive grant application budget and financial justification document.

**Grant:** ${grantName || "N/A"}
**Funding Amount Requested:** $${fundingAmount ? Number(fundingAmount).toLocaleString() : "N/A"}
**Grant Type:** ${grantType || "Federal / Foundation / Corporate"}
**Organization Type:** ${organizationType || "Nonprofit / University / Government"}
**Project Duration:** ${projectDuration || "12 months"}
**Focus Area:** ${focusArea || "General"}
**Year:** ${year || "2025"}
${personnel ? `Personnel Budget: $${Number(personnel).toLocaleString()}` : ""}
${equipment ? `Equipment: $${Number(equipment).toLocaleString()}` : ""}
${supplies ? `Supplies: $${Number(supplies).toLocaleString()}` : ""}
${travel ? `Travel: $${Number(travel).toLocaleString()}` : ""}
${subcontracts ? `Subcontracts: $${Number(subcontracts).toLocaleString()}` : ""}
${indirectCosts ? `Indirect Costs: ${indirectCosts}` : ""}
${costShare ? `Cost Share / Match: $${Number(costShare).toLocaleString()}` : ""}

Generate a comprehensive grant budget document including:
1. **Budget Summary** - total budget by category with % of total
2. **Personnel & Fringe Benefits** - staff positions, % effort, salary, fringe rate, justification
3. **Equipment Justification** - items >$5,000 with detailed reasoning
4. **Supplies & Materials** - consumables, software, office supplies with per-unit costs
5. **Travel Budget** - domestic/international trips with per diem calculations
6. **Subaward / Subcontract Budget** - partner organization breakdown
7. **Other Direct Costs** - publication costs, participant support, consultants
8. **Indirect Cost Calculation** - MTDC calculation, de minimis rate, or negotiated rate
9. **Cost Share / Matching Funds** - source and value of match
10. **Budget Narrative / Justification** - detailed paragraph for each line item
11. **Budget vs. Scope Alignment** - does the budget support the proposed scope?
12. **Audit-Ready Budget Notes** - compliance notes for grant regulations (2 CFR 200)

Format as clean markdown with tables and detailed justification text.`;

    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 2500 });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
