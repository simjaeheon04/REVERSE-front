import type { OfficerResponse } from "../../services/officerApi";

function termLabel(generation: number) {
  const value = String(generation);
  // The officer API uses e.g. 20261 and 20262 for the same calendar year.
  if (/^(19|20)\d{2}[12]?$/.test(value)) return value.slice(0, 4) + "년도";
  return generation > 0 ? value + "기" : "기수 미등록";
}

export function groupByTerm(officers: OfficerResponse[]) {
  const terms = new Map<string, OfficerResponse[]>();
  for (const officer of officers) {
    const term = termLabel(officer.generation);
    if (!terms.has(term)) terms.set(term, []);
    terms.get(term)?.push(officer);
  }
  return Array.from(terms).sort(([a], [b]) => b.localeCompare(a, "ko", { numeric: true }));
}

export function groupTeam(officers: OfficerResponse[]) {
  const presidents: OfficerResponse[] = [];
  const departments = new Map<string, OfficerResponse[]>();
  for (const officer of officers) {
    const role = officer.role?.trim();
    const department = officer.department?.trim();
    if (department === "회장단" || /^(회장|부회장|공동회장)$/.test(role)) {
      presidents.push(officer);
      continue;
    }
    const label = ["행사·홍보", "인사", "총무"].includes(department)
      ? department + "부" : department || "운영진";
    if (!departments.has(label)) departments.set(label, []);
    departments.get(label)?.push(officer);
  }
  return {
    presidents,
    departments: Array.from(departments, ([name, members]) => ({
      name,
      heads: members.filter((officer) => officer.role?.trim() === "부장"),
      staff: members.filter((officer) => officer.role?.trim() !== "부장"),
    })),
  };
}
