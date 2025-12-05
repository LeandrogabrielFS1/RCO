// Função para abrir modal de observações
function abrirObservacao(aluno) {
    const modal = document.getElementById('modal-observacao');
    modal.style.display = 'block';
    // Aqui você pode carregar observações salvas (ex.: de localStorage)
    document.getElementById('obs-text').value = localStorage.getItem(`obs-${aluno}`) || '';
    window.currentAluno = aluno;
}

// Função para fechar modal
function fecharModal() {
    document.getElementById('modal-observacao').style.display = 'none';
}

// Função para salvar observações
function salvarObservacao() {
    const obs = document.getElementById('obs-text').value;
    localStorage.setItem(`obs-${window.currentAluno}`, obs);
    alert('Observação salva!');
    fecharModal();
}

// Calcular frequência automaticamente (exemplo simples: baseado em faltas, assumindo 60 dias letivos)
function calcularFrequencia() {
    const alunos = [
        { id: 'ana', faltas: 5 },
        { id: 'bruno', faltas: 2 }
    ];
    alunos.forEach(aluno => {
        const freq = ((60 - aluno.faltas) / 60 * 100).toFixed(0) + '%';
        document.getElementById(`freq-${aluno.id}`).textContent = freq;
    });
}

// Inicializar cálculos ao carregar página
window.onload = calcularFrequencia;