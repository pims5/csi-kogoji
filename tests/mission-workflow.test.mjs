import test from 'node:test';import assert from 'node:assert/strict';import {validateTransition} from '../lib/mission-workflow.mjs';
test('create ready flow',()=>assert.equal(validateTransition({from:'brouillon',to:'a_verifier',authorized:true}).ok,true));
test('cannot skip states',()=>assert.equal(validateTransition({from:'brouillon',to:'cloturee',authorized:true,hasMfa:true,hasEvidence:true}).ok,false));
test('unauthorized denied',()=>assert.equal(validateTransition({from:'brouillon',to:'a_verifier'}).ok,false));
test('MFA required for assignment',()=>assert.equal(validateTransition({from:'prete',to:'affectee',authorized:true}).ok,false));
test('evidence required for confirmation',()=>assert.equal(validateTransition({from:'livraison_declaree',to:'livraison_confirmee',authorized:true,hasMfa:true}).ok,false));
test('confirmed delivery with evidence',()=>assert.equal(validateTransition({from:'livraison_declaree',to:'livraison_confirmee',authorized:true,hasMfa:true,hasEvidence:true}).ok,true));
