//Import 
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url'; 
import { randomUUID } from 'node:crypto';

//configurações
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const caminhoDados = path.join(__dirname, "..", "BD","agendas.json")
const caminhoDadosManutencao = path.join(__dirname, "..", "BD","dados.json")

//logicas
export async function listarTodos() {
    const conteudo = await fs.readFile(caminhoDados,'utf-8');
    return JSON.parse(conteudo);
}

//SalvaTodos
export async function salvarTodos(cadastros) {
    await fs.writeFile(caminhoDados, JSON.stringify(cadastros, null, 2), 'utf-8');
}
//Manipular o leds

export async function manipuladorLeads(dados) {
    const leads = await listarTodos()
    const lead={
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone:dados.telefone
    };

    leads.push(lead);
    await salvarTodos(leads);
    return lead;
}

//Manipula as manutenções
export async function manipuladorManutencao(dados) {
  
    const conteudo = await fs.readFile(caminhoDadosManutencao, 'utf-8');
    const manutencoes = JSON.parse(conteudo)
    const manutencao = {
        id: randomUUID(),
        data_evento: dados.data_evento,
        nome_evento: dados.nome,
        horario_evento: dados.Hora,
        estimativa_publico: dados.publico,
        modelo: dados.modelo,
        local_evento: dados.local,
        duracao: dados.duracao

    };

    manutencoes.push(manutencao)
    await fs.writeFile(caminhoDadosManutencao, JSON.stringify(manutencoes, null, 2 ), 'utf-8');
return manutencao;
}

//Funções auxiliares