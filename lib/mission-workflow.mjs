// Pure domain validation, not a database write or authorization boundary.
export const allowedTransitions=Object.freeze({
 brouillon:['a_verifier','suspendue'],a_verifier:['prete','brouillon','suspendue'],
 prete:['affectee','suspendue'],affectee:['en_cours','suspendue'],
 en_cours:['livraison_declaree','suspendue'],livraison_declaree:['livraison_confirmee','suspendue'],
 livraison_confirmee:['cloturee'],cloturee:[],suspendue:['a_verifier']});
export function validateTransition({from,to,hasMfa=false,hasEvidence=false,authorized=false}={}){
 if(!authorized)return {ok:false,reason:'UNAUTHORIZED'};
 if(!allowedTransitions[from]?.includes(to))return {ok:false,reason:'INVALID_TRANSITION'};
 if(['affectee','livraison_confirmee','cloturee'].includes(to)&&!hasMfa)return {ok:false,reason:'MFA_REQUIRED'};
 if(['livraison_confirmee','cloturee'].includes(to)&&!hasEvidence)return {ok:false,reason:'EVIDENCE_REQUIRED'};
 return {ok:true,reason:'VALID'};
}
