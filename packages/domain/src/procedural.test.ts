import {describe,it,expect} from "vitest";
import {preparePolicyReviewBrief,describeInsuranceHandoff} from "./procedural";
const hash="a".repeat(64);
const policy={policyVersionRef:"version_0001",policyRef:"policy_0001",sourceDocumentHash:hash,effectiveFrom:"2026-01-01T00:00:00Z",effectiveTo:"2027-01-01T00:00:00Z",endorsements:[]};
describe("procedural insurance",()=>{
 it("period end is excluded and no coverage confirmed",()=>{const x=preparePolicyReviewBrief({policy,asOf:policy.effectiveTo,items:[]});expect(x.inDeclaredPeriod).toBe(false);expect(x.coverageConfirmed).toBe(false);});
 it("stale source blocks review",()=>expect(preparePolicyReviewBrief({policy,asOf:"2026-06-01T00:00:00Z",items:[{id:"clause_0001",kind:"limit",status:"reviewed",sourceHash:"b".repeat(64),evidenceRef:"evidence_0001"}]}).state).toBe("review_blocked"));
 it("submission is not acknowledgment or acceptance",()=>{const x={caseRef:"case_0001",payloadHash:hash,operatorRef:"operator_0001",state:"acknowledged"};const receipt={caseRef:x.caseRef,payloadHash:hash,operatorRef:x.operatorRef,kind:"submission",ref:"receipt_0001"};expect(describeInsuranceHandoff({...x,receipt}).claim).toBe("unconfirmed");const y=describeInsuranceHandoff({...x,receipt:{...receipt,kind:"acknowledgment"}});expect(y.claim).toBe("acknowledged");expect(y.claimAccepted).toBe(false);});
});
