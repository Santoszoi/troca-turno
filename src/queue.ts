export type Ticket = {
  id: string; title: string; team: string; owner: string;
  priority: 'Alta' | 'Normal'; closed: boolean; next: string;
};
export const tickets: Ticket[] = [
  { id:'CH-041', title:'Impressora térmica sem conexão',team:'Loja',owner:'Lia',priority:'Alta',closed:false,next:'Confirmar teste do cabo com a loja.' },
  { id:'CH-042', title:'Pedido sem etiqueta de envio',team:'Expedição',owner:'Caio',priority:'Normal',closed:false,next:'Conferir o endereço antes da reimpressão.' },
  { id:'CH-043', title:'Coletor não conclui leitura',team:'Expedição',owner:'Iara',priority:'Alta',closed:false,next:'Testar o coletor reserva na bancada 2.' },
  { id:'CH-044', title:'Terminal sem tabela de preços',team:'Loja',owner:'Caio',priority:'Normal',closed:false,next:'Validar a nova tabela após sincronização.' },
  { id:'CH-045', title:'Segunda via do recibo',team:'Loja',owner:'Lia',priority:'Normal',closed:true,next:'' },
];
export function openQueue(source: Ticket[], team: string, highOnly: boolean) {
  return source.filter(t => !t.closed && (!team || t.team === team) && (!highOnly || t.priority === 'Alta'))
    .sort((a,b) => Number(b.priority === 'Alta') - Number(a.priority === 'Alta') || a.id.localeCompare(b.id));
}
export function handover(source: Ticket[], ids: string[]) {
  const chosen = openQueue(source,'',false).filter(t => ids.includes(t.id));
  if (!chosen.length) return '';
  return ['PASSAGEM DE PLANTÃO | DEMONSTRAÇÃO', ...chosen.map(t =>
    [t.id + ' · ' + t.title, t.priority + ' | ' + t.team + ' | Responsável: ' + t.owner, 'Próxima ação: ' + t.next].join('\n')
  )].join('\n\n');
}
