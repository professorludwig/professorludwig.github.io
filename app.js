const $=id=>document.getElementById(id);
function val(id){return $(id).value.trim()}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('gerar').addEventListener('click',()=>{
 const etapa=val('etapa'),ano=val('ano'),comp=val('componente'),tema=val('tema'),dur=val('duracao');
 if(!ano||!comp){alert('Preencha pelo menos o ano/turma e o componente curricular.');return}
 const titulo=tema||'Aula: '+comp;
 const recursos=val('recursos')||'Materiais disponíveis na escola e recursos simples';
 const adapt=val('adaptacoes')||'Oferecer diferentes formas de participação, respeitar os ritmos de aprendizagem e ajustar regras, materiais e agrupamentos conforme as necessidades observadas.';
 const turma=val('turma')||'Não informado';
 const minutos=parseInt(dur)||50, a=Math.round(minutos*.15), b=Math.round(minutos*.7), c=minutos-a-b;
 $('plano').innerHTML=`<h2>${escapeHTML(titulo)}</h2><p><strong>Nível:</strong> ${escapeHTML(etapa)}<br><strong>Ano/turma:</strong> ${escapeHTML(ano)}<br><strong>Componente:</strong> ${escapeHTML(comp)}<br><strong>Tema:</strong> ${escapeHTML(tema||'A definir')}<br><strong>Duração:</strong> ${escapeHTML(dur)}<br><strong>Número de estudantes:</strong> ${escapeHTML(turma)}</p>
 <h3>1. Habilidades curriculares</h3><p><strong>BNCC:</strong> inserir código e transcrição literal da habilidade conferida no documento oficial, compatível com o ano e o componente.</p><p><strong>BNCC Computação:</strong> verificar se a proposta desenvolve alguma habilidade pertinente. Se não houver relação, registrar “não se aplica a esta aula”.</p><p><strong>Referencial Curricular Gaúcho:</strong> para turmas do Rio Grande do Sul, inserir o complemento correspondente à habilidade BNCC, após conferência.</p>
 <h3>2. Objetivos de aprendizagem</h3><ul><li>Desenvolver aprendizagens relacionadas ao tema, com participação ativa dos estudantes.</li><li>Aplicar conhecimentos e estratégias em situações práticas e contextualizadas.</li><li>Demonstrar progressos por meio de registros, produções ou participação nas atividades.</li></ul>
 <h3>3. Materiais e recursos</h3><p>${escapeHTML(recursos)}</p>
 <h3>4. Desenvolvimento da aula</h3><p><strong>Acolhida e problematização (${a} min):</strong> apresentar uma situação disparadora, levantar conhecimentos prévios e explicitar o desafio da aula.</p><p><strong>Atividade principal (${b} min):</strong> organizar os estudantes em duplas, grupos ou estações. Propor uma tarefa prática relacionada a “${escapeHTML(tema||'o conteúdo') }”, com momentos de experimentação, diálogo e socialização. O professor acompanha, questiona e oferece intervenções.</p><p><strong>Sistematização e fechamento (${c} min):</strong> retomar o desafio inicial, compartilhar descobertas e registrar o que foi aprendido.</p>
 <h3>5. Adaptações e inclusão</h3><p>${escapeHTML(adapt)}</p>
 <h3>6. Avaliação formativa</h3><p>Observar a participação, as estratégias utilizadas, a cooperação e a capacidade de explicar o que foi realizado. Registrar evidências de aprendizagem e identificar quem precisa de retomada ou desafio adicional.</p>
 <h3>7. Continuidade / variação</h3><p>Propor uma segunda situação com maior complexidade ou permitir que os estudantes criem uma variação da atividade, explicando as escolhas realizadas.</p>
 <p><em>Planejador Pedagógico · criado pelo Professor Leandro Ludwig</em></p>`;
 $('resultado').hidden=false;$('resultado').scrollIntoView({behavior:'smooth'});
});
$('limpar').addEventListener('click',()=>{['ano','componente','tema','turma','recursos','adaptacoes'].forEach(id=>$(id).value='');$('resultado').hidden=true});
$('imprimir').addEventListener('click',()=>window.print());
$('copiar').addEventListener('click',async()=>{const t=$('plano').innerText;try{await navigator.clipboard.writeText(t);alert('Plano copiado!')}catch(e){alert('Selecione o texto do plano e copie manualmente.')}});
