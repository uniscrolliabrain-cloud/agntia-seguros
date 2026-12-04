import {z} from "zod";
import {opaqueIdSchema,sha256HexSchema,isoInstantSchema} from "@agntia/contracts";
import {policyVersionSchema} from "./policy";
export const policyReviewBriefSchema=z.strictObject({policy:policyVersionSchema,asOf:isoInstantSchema,items:z.array(z.strictObject({id:opaqueIdSchema,kind:z.enum(["coverage","exclusion","limit","deductible","renewal"]),status:z.enum(["reviewed","unknown","conflicting"]),sourceHash:sha256HexSchema,evidenceRef:opaqueIdSchema.optional()})).max(200)});
export function preparePolicyReviewBrief(raw:unknown){
 const x=policyReviewBriefSchema.parse(raw);
 if(new Set(x.items.map(i=>i.id)).size!==x.items.length)throw Error("DUPLICATE_ITEM");
 const start=Date.parse(x.policy.effectiveFrom),end=x.policy.effectiveTo===null?null:Date.parse(x.policy.effectiveTo),at=Date.parse(x.asOf);
 if(!Number.isFinite(start)||!Number.isFinite(at)||(end!==null&&(!Number.isFinite(end)||end<=start)))throw Error("INVALID_PERIOD");
 const inPeriod=at>=start&&(end===null||at<end);
 const missing=x.items.filter(i=>i.status!=="reviewed"||!i.evidenceRef||i.sourceHash!==x.policy.sourceDocumentHash).map(i=>i.id);
 return {policyVersionRef:x.policy.policyVersionRef,inDeclaredPeriod:inPeriod,missing,state:!inPeriod||missing.length||!x.items.length?"review_blocked":"professional_review_required",coverageConfirmed:false as const,authorizesContract:false as const};
}
export const insuranceHandoffPresentationSchema=z.strictObject({caseRef:opaqueIdSchema,payloadHash:sha256HexSchema,operatorRef:opaqueIdSchema,state:z.enum(["draft","submitted","acknowledged","unknown"]),receipt:z.strictObject({caseRef:opaqueIdSchema,payloadHash:sha256HexSchema,operatorRef:opaqueIdSchema,kind:z.enum(["submission","acknowledgment"]),ref:opaqueIdSchema}).optional()});
export function describeInsuranceHandoff(raw:unknown){
 const x=insuranceHandoffPresentationSchema.parse(raw),r=x.receipt;
 const bound=!!r&&r.caseRef===x.caseRef&&r.payloadHash===x.payloadHash&&r.operatorRef===x.operatorRef;
 const confirmed=bound&&((x.state==="submitted"&&r?.kind==="submission")||(x.state==="acknowledged"&&r?.kind==="acknowledgment"));
 return {claim:confirmed?x.state:"unconfirmed",phase:confirmed?"result_explanation":x.state==="draft"?"explanation":"blocked_explanation",coverageConfirmed:false as const,claimAccepted:false as const,authorizesEffect:false as const};
}
