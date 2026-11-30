import React, { useRef, useState } from 'react';
import {createRoot} from 'react-dom/client';
import {tickets, openQueue, handover} from './queue';
import './style.css';

function App(){
  const [team,setTeam]=useState(''), [high,setHigh]=useState(false);
  const [ids,setIds]=useState<string[]>([]), [message,setMessage]=useState('');
  const area=useRef<HTMLTextAreaElement>(null);
  const queue=openQueue(tickets,team,high), note=handover(tickets,ids);
  const hidden=ids.filter(id=>!queue.some(t=>t.id===id)).length;
  function toggle(id:string){setIds(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);setMessage('');}
  function download(){
    if(!note)return;
    const url=URL.createObjectURL(new Blob([note],{type:'text/plain;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='passagem-de-plantao.txt';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1500);setMessage('Arquivo de texto gerado.');
  }
  return <><header><strong>MS / Marcos Solutions</strong><span>LABORATÓRIO DE SUPORTE</span></header>
    <main><div className="kicker">CADERNO DE OPERAÇÕES &nbsp; / &nbsp; 01</div>
    <h1>Troca de Turno<span>.</span></h1><p className="intro">Selecione as pendências e prepare a próxima ação para quem assume o plantão.</p>
    <div className="layout"><section><h2>Fila em aberto</h2>
      <div className="filters"><label>Equipe <select value={team} onChange={e=>setTeam(e.target.value)}><option value="">Todas as equipes</option><option>Loja</option><option>Expedição</option></select></label>
      <label><input type="checkbox" checked={high} onChange={e=>setHigh(e.target.checked)}/> Só prioridade alta</label></div>
      <p className="meta" role="status">{queue.length} chamados nesta fila</p>
      <ul>{queue.map(t=><li key={t.id}><label className="ticket"><input type="checkbox" checked={ids.includes(t.id)} onChange={()=>toggle(t.id)}/>
      <span><small>{t.id} · {t.team}</small><b>{t.title}</b><span className="owner">Responsável: {t.owner}</span></span><em className={t.priority==='Alta'?'high':''}>{t.priority}</em></label></li>)}</ul>
    </section><section className="brief"><div className="kicker">SAÍDA / TEXTO SIMPLES</div><h2>Resumo do plantão</h2>
      <p role="status">{ids.length} selecionado(s) · {hidden} fora do filtro</p>
      <label htmlFor="summary">Prévia para o próximo turno</label>
      <textarea id="summary" ref={area} readOnly value={note} placeholder="Marque um chamado para ver responsável e próxima ação."/>
      <div className="actions"><button disabled={!note} onClick={download}>Baixar resumo .txt</button>
      <button className="secondary" disabled={!note} onClick={()=>{area.current?.focus();area.current?.select();setMessage('Texto selecionado para copiar.');}}>Selecionar texto</button></div>
      <p role="status">{message}</p></section></div><footer>PROJETO PRÓPRIO · DEMONSTRAÇÃO &nbsp; / &nbsp; Dados fictícios. A seleção é descartada ao atualizar.</footer></main></>;
}
createRoot(document.getElementById('root')!).render(<App/>);
