import test from 'node:test';
import assert from 'node:assert/strict';
import {tickets,openQueue,handover} from '../src/queue.ts';
test('closed work never enters the queue',()=>assert.ok(openQueue(tickets,'',false).every(t=>!t.closed)));
test('combines team and priority constraints',()=>assert.deepEqual(openQueue(tickets,'Expedição',true).map(t=>t.id),['CH-043']));
test('high priority first, then ID, independent of input order',()=>assert.deepEqual(openQueue([...tickets].reverse(),'',false).map(t=>t.id),['CH-041','CH-043','CH-042','CH-044']));
test('selection survives a change of view',()=>{const ids=['CH-041','CH-042'];assert.equal(openQueue(tickets,'Expedição',true).filter(t=>ids.includes(t.id)).length,0);const note=handover(tickets,ids);assert.match(note,/CH-041/);assert.match(note,/CH-042/);});
test('ignores unknown and closed selections',()=>assert.equal(handover(tickets,['CH-045','CH-999']),''));
test('exports one entry per selected case with owner and next action',()=>{const note=handover(tickets,['CH-041','CH-041']);assert.equal(note.match(/CH-041/g).length,1);assert.match(note,/Responsável: Lia/);assert.match(note,/Próxima ação: Confirmar teste do cabo/);});
