import type { CaseStudy } from "@/content/schema";

export interface PortfolioTotals {
  totalCases: number;
  passedCases: number;
  failedCases: number;
  passRate: number;
  totalBugs: number;
  totalEvidence: number;
  totalModules: number;
  totalEndpoints: number;
}

export function buildPortfolioTotals(studies: CaseStudy[]): PortfolioTotals {
  const totalCases = studies.reduce((acc, item) => acc + item.metrics.testCasesTotal, 0);
  const passedCases = studies.reduce((acc, item) => acc + item.metrics.testCasesPassed, 0);
  const failedCases = studies.reduce((acc, item) => acc + item.metrics.testCasesFailed, 0);
  const totalBugs = studies.reduce((acc, item) => acc + item.metrics.bugsTotal, 0);
  const totalEvidence = studies.reduce((acc, item) => acc + item.metrics.evidenceCount, 0);
  const totalModules = studies.reduce((acc, item) => acc + (item.metrics.modulesCovered ?? 0), 0);
  const totalEndpoints = studies.reduce((acc, item) => acc + (item.metrics.endpointsTested ?? 0), 0);
  const passRate = totalCases > 0 ? Math.round((passedCases / totalCases) * 100) : 0;

  return {
    totalCases,
    passedCases,
    failedCases,
    passRate,
    totalBugs,
    totalEvidence,
    totalModules,
    totalEndpoints
  };
}
