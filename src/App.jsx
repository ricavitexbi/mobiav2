import React, { useState, useRef, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Car, Send, Sparkles, Plus, Edit3, Trash2, X, Save, Search, User, Users, Bot, Lightbulb, Zap, RefreshCw, Target } from 'lucide-react';

// ============================================================================
// DADOS GERADOS COM LÓGICA CORRIGIDA (idade = ano_transação - ano_veículo)
// ============================================================================

const dadosIniciais = {
  macro: {
    selic: { valor: 10.38, variacao: -0.25, tendencia: 'queda' },
    ipca: { valor: 0.31, acumulado12m: 3.73 },
    taxaFinanciamento: { media: 1.49 },
    dataReferencia: '2024-11-14'
  },

  inventarioInicial: [
    { id: 'VEI0001', modelo: 'HB20', marca: 'Hyundai', ano: 2020, cor: 'Preto', km: 66756, categoria: 'popular', diasPatio: 28, precoAtual: 44903, valorCompra: 36251, fipe: 43777, demanda: 'alta', estado: 'Bom' },
    { id: 'VEI0002', modelo: 'Onix', marca: 'Chevrolet', ano: 2019, cor: 'Cinza', km: 74008, categoria: 'popular', diasPatio: 61, precoAtual: 39502, valorCompra: 31645, fipe: 39579, demanda: 'alta', estado: 'Bom' },
    { id: 'VEI0003', modelo: 'Polo', marca: 'Volkswagen', ano: 2024, cor: 'Preto', km: 10180, categoria: 'popular', diasPatio: 42, precoAtual: 92003, valorCompra: 77323, fipe: 85000, demanda: 'alta', estado: 'Muito Bom' },
    { id: 'VEI0004', modelo: 'HB20', marca: 'Hyundai', ano: 2021, cor: 'Prata', km: 47048, categoria: 'popular', diasPatio: 20, precoAtual: 51473, valorCompra: 44445, fipe: 49747, demanda: 'alta', estado: 'Muito Bom' },
    { id: 'VEI0005', modelo: 'Mobi', marca: 'Fiat', ano: 2019, cor: 'Preto', km: 69643, categoria: 'popular', diasPatio: 94, precoAtual: 31792, valorCompra: 25532, fipe: 30608, demanda: 'alta', estado: 'Bom' },
    { id: 'VEI0006', modelo: 'Kwid', marca: 'Renault', ano: 2018, cor: 'Prata', km: 92628, categoria: 'popular', diasPatio: 41, precoAtual: 28582, valorCompra: 24450, fipe: 28793, demanda: 'alta', estado: 'Muito Bom' },
    { id: 'VEI0007', modelo: 'Kwid', marca: 'Renault', ano: 2019, cor: 'Verde', km: 80285, categoria: 'popular', diasPatio: 66, precoAtual: 32140, valorCompra: 27061, fipe: 32719, demanda: 'alta', estado: 'Bom' },
    { id: 'VEI0008', modelo: 'Onix', marca: 'Chevrolet', ano: 2024, cor: 'Vermelho', km: 10000, categoria: 'popular', diasPatio: 28, precoAtual: 78120, valorCompra: 67612, fipe: 75000, demanda: 'alta', estado: 'Bom' },
    { id: 'VEI0009', modelo: 'Compass', marca: 'Jeep', ano: 2021, cor: 'Cinza', km: 45000, categoria: 'suv', diasPatio: 95, precoAtual: 142000, valorCompra: 126350, fipe: 148500, demanda: 'media', estado: 'Bom' },
    { id: 'VEI0010', modelo: 'Corolla', marca: 'Toyota', ano: 2020, cor: 'Prata', km: 52000, categoria: 'medio', diasPatio: 15, precoAtual: 98500, valorCompra: 83220, fipe: 102000, demanda: 'alta', estado: 'Muito Bom' },
    { id: 'VEI0011', modelo: 'T-Cross', marca: 'Volkswagen', ano: 2023, cor: 'Branco', km: 18000, categoria: 'suv', diasPatio: 8, precoAtual: 128000, valorCompra: 107350, fipe: 132500, demanda: 'alta', estado: 'Excelente' },
    { id: 'VEI0012', modelo: 'Civic', marca: 'Honda', ano: 2019, cor: 'Preto', km: 78000, categoria: 'medio', diasPatio: 102, precoAtual: 92000, valorCompra: 82750, fipe: 96800, demanda: 'baixa', estado: 'Bom' },
  ],

  clientesInicial: [
    { id: 'CLI0001', nome: 'Fernando Pereira', idade: 47, renda: 5599, scoreCredito: 714, preferencia: 'popular', formaPagamento: 'financiado', cidade: 'São Paulo', telefone: '(11) 99000-1000', email: 'fernando@email.com', recorrente: true, segmento: 'Médio' },
    { id: 'CLI0002', nome: 'Juliana Soares', idade: 60, renda: 5337, scoreCredito: 626, preferencia: 'medio', formaPagamento: 'financiado', cidade: 'Ribeirão Preto', telefone: '(11) 99001-1001', email: 'juliana@email.com', recorrente: true, segmento: 'Médio' },
    { id: 'CLI0003', nome: 'Carla Martins', idade: 60, renda: 8806, scoreCredito: 603, preferencia: 'suv', formaPagamento: 'financiado', cidade: 'São Paulo', telefone: '(11) 99002-1002', email: 'carla@email.com', recorrente: true, segmento: 'Alto' },
    { id: 'CLI0004', nome: 'Letícia Araújo', idade: 48, renda: 4759, scoreCredito: 603, preferencia: 'popular', formaPagamento: 'financiado', cidade: 'São Paulo', telefone: '(11) 99003-1003', email: 'leticia@email.com', recorrente: false, segmento: 'Médio' },
    { id: 'CLI0005', nome: 'Paulo Monteiro', idade: 44, renda: 2305, scoreCredito: 477, preferencia: 'popular', formaPagamento: 'vista', cidade: 'São Paulo', telefone: '(11) 99004-1004', email: 'paulo@email.com', recorrente: false, segmento: 'Econômico' },
    { id: 'CLI0006', nome: 'Daniel Pereira', idade: 35, renda: 3615, scoreCredito: 681, preferencia: 'medio', formaPagamento: 'financiado', cidade: 'Ribeirão Preto', telefone: '(11) 99005-1005', email: 'daniel@email.com', recorrente: false, segmento: 'Médio' },
    { id: 'CLI0007', nome: 'Ricardo Martins', idade: 31, renda: 2961, scoreCredito: 796, preferencia: 'popular', formaPagamento: 'financiado', cidade: 'Campinas', telefone: '(11) 99006-1006', email: 'ricardo@email.com', recorrente: false, segmento: 'Econômico' },
    { id: 'CLI0008', nome: 'Rafael Alves', idade: 39, renda: 6206, scoreCredito: 507, preferencia: 'medio', formaPagamento: 'financiado', cidade: 'São Paulo', telefone: '(11) 99007-1007', email: 'rafael@email.com', recorrente: false, segmento: 'Médio' },
  ],

  vendasMensais: [
    { mes: 'Abr', vendas: 15, receita: 1121366, lucro: 131394 },
    { mes: 'Mai', vendas: 16, receita: 1421002, lucro: 198380 },
    { mes: 'Jun', vendas: 15, receita: 1139752, lucro: 152691 },
    { mes: 'Jul', vendas: 15, receita: 1079600, lucro: 163118 },
    { mes: 'Ago', vendas: 16, receita: 1308347, lucro: 195011 },
    { mes: 'Set', vendas: 17, receita: 1031592, lucro: 145841 },
    { mes: 'Out', vendas: 18, receita: 1252705, lucro: 175765 },
    { mes: 'Nov', vendas: 19, receita: 1412875, lucro: 223764 },
  ],

  estatisticas: {
    totalVendas: 375,
    receitaTotal: 27500928,
    lucroTotal: 3882304,
    margemMedia: 16.36,
    ticketMedio: 73335
  },

  marcasModelos: {
    'Chevrolet': ['Onix', 'Onix Plus', 'Tracker', 'S10', 'Spin', 'Cruze'],
    'Volkswagen': ['Gol', 'Polo', 'T-Cross', 'Nivus', 'Virtus', 'Tiguan'],
    'Fiat': ['Argo', 'Mobi', 'Strada', 'Toro', 'Pulse', 'Cronos'],
    'Hyundai': ['HB20', 'HB20S', 'Creta', 'Tucson'],
    'Toyota': ['Corolla', 'Corolla Cross', 'Yaris', 'Hilux', 'SW4'],
    'Honda': ['Civic', 'City', 'HR-V', 'CR-V', 'Fit'],
    'Jeep': ['Renegade', 'Compass', 'Commander'],
    'Ford': ['Ka', 'EcoSport', 'Ranger', 'Territory'],
    'Renault': ['Kwid', 'Sandero', 'Duster', 'Captur'],
    'Nissan': ['Kicks', 'Versa', 'Sentra', 'Frontier'],
  }
};

// ============================================================================
// FUNÇÕES DE CÁLCULO CORRIGIDAS
// ============================================================================

const ANO_ATUAL = 2024;

const calcularIdadeVeiculo = (anoVeiculo, dataReferencia = null) => {
  const anoRef = dataReferencia ? new Date(dataReferencia).getFullYear() : ANO_ATUAL;
  return Math.max(0, anoRef - anoVeiculo);
};

const calcularKmEsperada = (anoVeiculo, dataReferencia = null, kmPorAno = 15000) => {
  const idade = calcularIdadeVeiculo(anoVeiculo, dataReferencia);
  return idade * kmPorAno;
};

const analisarKm = (km, anoVeiculo, dataReferencia = null) => {
  const kmEsperada = calcularKmEsperada(anoVeiculo, dataReferencia);
  const diferenca = km - kmEsperada;
  const percentual = kmEsperada > 0 ? (diferenca / kmEsperada) * 100 : 0;
  
  let status, descricao;
  if (percentual <= -20) { status = 'excelente'; descricao = 'Km muito baixa'; }
  else if (percentual <= 10) { status = 'normal'; descricao = 'Km dentro do esperado'; }
  else if (percentual <= 30) { status = 'atencao'; descricao = 'Km acima da média'; }
  else { status = 'alta'; descricao = 'Km muito alta'; }
  
  return { kmEsperada, diferenca, percentual, status, descricao };
};

const getStatus = (dias) => dias > 90 ? 'Crítico' : dias > 60 ? 'Atenção' : dias > 30 ? 'Normal' : 'Novo';

const calcularMatchClienteVeiculo = (cliente, veiculo, macro) => {
  let score = 0;
  let fatores = [];
  let alertas = [];

  if (cliente.preferencia === veiculo.categoria) {
    score += 30;
    fatores.push({ f: 'Categoria ideal', v: 30 });
  } else if ((cliente.preferencia === 'popular' && veiculo.categoria === 'medio') || (cliente.preferencia === 'medio' && veiculo.categoria === 'suv')) {
    score += 15;
    fatores.push({ f: 'Upgrade potencial', v: 15 });
  }

  const parcelaEstimada = veiculo.precoAtual * 0.025;
  const comprometimento = (parcelaEstimada / cliente.renda) * 100;

  if (comprometimento <= 20) { score += 35; fatores.push({ f: 'Parcela confortável', v: 35 }); }
  else if (comprometimento <= 30) { score += 25; fatores.push({ f: 'Parcela adequada', v: 25 }); }
  else if (comprometimento <= 40) { score += 10; alertas.push('Comprometimento alto'); }

  if (cliente.scoreCredito >= 750) { score += 20; }
  else if (cliente.scoreCredito >= 650) { score += 15; }
  else if (cliente.scoreCredito >= 550) { score += 8; }

  if (cliente.recorrente) { score += 10; }
  if (veiculo.diasPatio > 60) { score += 5; }

  const analiseKm = analisarKm(veiculo.km, veiculo.ano);
  if (analiseKm.status === 'excelente') { score += 5; }
  else if (analiseKm.status === 'alta') { score -= 5; alertas.push(`Km ${analiseKm.percentual.toFixed(0)}% acima`); }

  const descontoVista = veiculo.diasPatio > 60 ? 5 : veiculo.diasPatio > 30 ? 4 : 3;
  const precoFinanciado = Math.round(veiculo.fipe * 0.98);
  const precoVista = Math.round(precoFinanciado * (1 - descontoVista / 100));

  return { score: Math.min(Math.max(score, 0), 100), fatores, alertas, precos: { vista: precoVista, financiado: precoFinanciado, descontoVista }, analiseKm };
};

const gerarSugestoesParaCliente = (cliente, inventario, macro) => {
  return inventario
    .map(veiculo => ({ veiculo, ...calcularMatchClienteVeiculo(cliente, veiculo, macro) }))
    .filter(m => m.score >= 30)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
};

// ============================================================================
// CHATBOT IA
// ============================================================================

const criarChatbotIA = (inventario, clientes, macro, estatisticas) => {
  
  const analisarEstoque = () => {
    const criticos = inventario.filter(v => v.diasPatio > 90);
    const atencao = inventario.filter(v => v.diasPatio > 60 && v.diasPatio <= 90);
    const novos = inventario.filter(v => v.diasPatio <= 30);
    const valorTotal = inventario.reduce((s, v) => s + v.precoAtual, 0);
    const diasMedio = Math.round(inventario.reduce((s, v) => s + v.diasPatio, 0) / inventario.length);
    const potencialLucro = inventario.reduce((s, v) => s + (v.precoAtual - v.valorCompra), 0);
    
    const analiseKmEstoque = inventario.map(v => ({ ...v, analiseKm: analisarKm(v.km, v.ano) }));
    const kmExcelente = analiseKmEstoque.filter(v => v.analiseKm.status === 'excelente').length;
    const kmAlta = analiseKmEstoque.filter(v => v.analiseKm.status === 'alta').length;
    
    return { criticos, atencao, novos, valorTotal, diasMedio, potencialLucro, total: inventario.length, kmExcelente, kmAlta, analiseKmEstoque };
  };

  const encontrarOportunidades = () => {
    const oportunidades = [];
    const estoque = analisarEstoque();
    
    estoque.criticos.forEach(veiculo => {
      const clientesCompativeis = clientes.filter(c => calcularMatchClienteVeiculo(c, veiculo, macro).score >= 60);
      if (clientesCompativeis.length > 0) {
        oportunidades.push({ tipo: 'match_urgente', veiculo, clientes: clientesCompativeis, mensagem: `🚨 ${veiculo.marca} ${veiculo.modelo} há ${veiculo.diasPatio} dias! ${clientesCompativeis.length} cliente(s): ${clientesCompativeis.map(c => c.nome.split(' ')[0]).join(', ')}` });
      }
    });

    estoque.analiseKmEstoque.filter(v => v.analiseKm.status === 'excelente' && v.diasPatio < 30).forEach(veiculo => {
      oportunidades.push({ tipo: 'km_baixa', veiculo, mensagem: `✨ ${veiculo.marca} ${veiculo.modelo} km ${Math.abs(veiculo.analiseKm.percentual).toFixed(0)}% abaixo da média!` });
    });

    clientes.filter(c => c.recorrente).forEach(cliente => {
      const veiculosCompativeis = inventario.filter(v => calcularMatchClienteVeiculo(cliente, v, macro).score >= 70);
      if (veiculosCompativeis.length > 0) {
        oportunidades.push({ tipo: 'cliente_fiel', cliente, mensagem: `⭐ Cliente fiel ${cliente.nome} tem ${veiculosCompativeis.length} match(es) 70%+` });
      }
    });

    return oportunidades;
  };

  const gerarInsightsDiarios = () => {
    const estoque = analisarEstoque();
    const oportunidades = encontrarOportunidades();
    const insights = [];

    if (macro.selic.tendencia === 'queda') {
      insights.push({ icone: '📉', texto: `Selic em queda (${macro.selic.valor}%) favorece financiamentos!` });
    }
    if (estoque.criticos.length > 0) {
      insights.push({ icone: '🚨', texto: `${estoque.criticos.length} veículo(s) crítico(s) (+90 dias). Reduzir preço 5-8%.` });
    }
    if (estoque.kmExcelente > 0) {
      insights.push({ icone: '✨', texto: `${estoque.kmExcelente} veículo(s) com km abaixo da média. Ótimo argumento!` });
    }
    insights.push({ icone: '💰', texto: `Potencial de lucro: R$ ${(estoque.potencialLucro / 1000).toFixed(0)}k. Dias médio: ${estoque.diasMedio}.` });

    const totalMatches = oportunidades.filter(o => o.tipo === 'match_urgente').reduce((s, o) => s + o.clientes.length, 0);
    if (totalMatches > 0) {
      insights.push({ icone: '🎯', texto: `${totalMatches} matches urgentes identificados!` });
    }

    return insights;
  };

  const processarMensagem = (mensagem) => {
    const msg = mensagem.toLowerCase().trim();
    const estoque = analisarEstoque();
    const oportunidades = encontrarOportunidades();

    if (msg.match(/^(oi|olá|ola|hey|ei|bom dia|boa tarde|boa noite)/)) {
      const hora = new Date().getHours();
      const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';
      return { texto: `${saudacao}! 👋 Sou a Mob.IA v8 com cálculo de idade corrigido. Como posso ajudar?`, sugestoes: ['Ver oportunidades', 'Análise de km', 'Analisar estoque'] };
    }

    if (msg.match(/(quilometr|km|rodado|idade|anos de uso)/)) {
      let resposta = `📏 **Análise de Km (idade correta - ref: ${ANO_ATUAL}):**\n\n`;
      resposta += `• ✨ Km excelente: ${estoque.kmExcelente} veículos\n`;
      resposta += `• ✅ Km normal: ${estoque.total - estoque.kmExcelente - estoque.kmAlta} veículos\n`;
      resposta += `• ⚠️ Km alta: ${estoque.kmAlta} veículos\n\n`;
      
      const destaques = estoque.analiseKmEstoque.filter(v => v.analiseKm.status === 'excelente').slice(0, 3);
      if (destaques.length > 0) {
        resposta += `**Destaques (km baixa):**\n`;
        destaques.forEach(v => { resposta += `• ${v.marca} ${v.modelo} ${v.ano}: ${v.km.toLocaleString()} km (esperado: ${v.analiseKm.kmEsperada.toLocaleString()})\n`; });
      }
      return { texto: resposta };
    }

    if (msg.match(/(oportunidade|chance|venda|dica|sugest|insight)/)) {
      let resposta = `🎯 **Oportunidades:**\n\n`;
      const matchesUrgentes = oportunidades.filter(o => o.tipo === 'match_urgente');
      const kmBaixa = oportunidades.filter(o => o.tipo === 'km_baixa');
      
      if (matchesUrgentes.length > 0) {
        resposta += `**Matches Urgentes:**\n`;
        matchesUrgentes.slice(0, 3).forEach(o => { resposta += `• ${o.mensagem}\n`; });
        resposta += `\n`;
      }
      if (kmBaixa.length > 0) {
        resposta += `**Km Baixa (margem extra):**\n`;
        kmBaixa.slice(0, 2).forEach(o => { resposta += `• ${o.mensagem}\n`; });
      }
      if (oportunidades.length === 0) resposta = `✅ Estoque bem posicionado!`;
      return { texto: resposta };
    }

    if (msg.match(/(estoque|inventário|veículos|carros|quantos)/)) {
      const porCategoria = { popular: inventario.filter(v => v.categoria === 'popular').length, medio: inventario.filter(v => v.categoria === 'medio').length, suv: inventario.filter(v => v.categoria === 'suv').length };
      return { texto: `📊 **Estoque:**\n\n• Total: ${estoque.total} veículos\n• Valor: R$ ${(estoque.valorTotal / 1000000).toFixed(2)}M\n• Potencial lucro: R$ ${(estoque.potencialLucro / 1000).toFixed(0)}k\n• Dias médio: ${estoque.diasMedio}\n\n**Categoria:** Popular: ${porCategoria.popular} | Médio: ${porCategoria.medio} | SUV: ${porCategoria.suv}\n\n**Status:** 🟢 Novos: ${estoque.novos.length} | 🟡 Atenção: ${estoque.atencao.length} | 🔴 Críticos: ${estoque.criticos.length}\n\n**Km:** ✨ Excelente: ${estoque.kmExcelente} | ⚠️ Alta: ${estoque.kmAlta}` };
    }

    if (msg.match(/(crítico|urgente|parado|encalhado|90 dias)/)) {
      if (estoque.criticos.length === 0) return { texto: `✅ Nenhum veículo crítico!` };
      let resposta = `🚨 **${estoque.criticos.length} Crítico(s):**\n\n`;
      estoque.criticos.forEach(v => {
        const analiseKm = analisarKm(v.km, v.ano);
        const clientesCompativeis = clientes.filter(c => calcularMatchClienteVeiculo(c, v, macro).score >= 60);
        resposta += `**${v.marca} ${v.modelo} ${v.ano}**\n• ${v.diasPatio} dias | Km: ${v.km.toLocaleString()} (${analiseKm.descricao})\n• Preço: R$ ${v.precoAtual.toLocaleString()} → Sugestão: R$ ${Math.round(v.fipe * 0.92).toLocaleString()}\n• Clientes: ${clientesCompativeis.length > 0 ? clientesCompativeis.map(c => c.nome.split(' ')[0]).join(', ') : 'Nenhum'}\n\n`;
      });
      return { texto: resposta };
    }

    if (msg.match(/(match|compatível|ideal|melhor cliente)/)) {
      const melhoresMatches = [];
      inventario.forEach(veiculo => {
        clientes.forEach(cliente => {
          const match = calcularMatchClienteVeiculo(cliente, veiculo, macro);
          if (match.score >= 70) melhoresMatches.push({ veiculo, cliente, score: match.score, analiseKm: match.analiseKm });
        });
      });
      melhoresMatches.sort((a, b) => b.score - a.score);
      const top5 = melhoresMatches.slice(0, 5);
      if (top5.length === 0) return { texto: `🤔 Sem matches 70%+. Cadastre mais clientes.` };
      let resposta = `💕 **Top Matches:**\n\n`;
      top5.forEach((m, i) => {
        const kmIcon = m.analiseKm.status === 'excelente' ? '✨' : m.analiseKm.status === 'alta' ? '⚠️' : '✅';
        resposta += `${i + 1}. **${m.cliente.nome}** ↔ ${m.veiculo.marca} ${m.veiculo.modelo}\n   ${m.score}% | R$ ${m.veiculo.precoAtual.toLocaleString()} | ${kmIcon} ${m.veiculo.km.toLocaleString()} km\n\n`;
      });
      return { texto: resposta };
    }

    if (msg.match(/(selic|juros|economia|financiamento)/)) {
      return { texto: `📈 **Economia (${macro.dataReferencia}):**\n\n• Selic: ${macro.selic.valor}% (${macro.selic.tendencia})\n• IPCA 12m: ${macro.ipca.acumulado12m}%\n• Taxa financiamento: ${macro.taxaFinanciamento.media}% a.m.\n\n${macro.selic.tendencia === 'queda' ? '✅ Momento favorável para financiamentos!' : '⚠️ Foque em populares e condições flexíveis.'}` };
    }

    if (msg.match(/(ajuda|help|comandos)/)) {
      return { texto: `🤖 **Comandos:**\n\n• "oportunidades" - Chances de venda\n• "estoque" - Análise completa\n• "km" - Análise de quilometragem\n• "críticos" - Veículos parados\n• "matches" - Pares cliente-veículo\n• "economia" - Selic e juros`, sugestoes: ['Ver oportunidades', 'Análise de km', 'Melhores matches'] };
    }

    const veiculoMencionado = inventario.find(v => msg.includes(v.modelo.toLowerCase()) || msg.includes(v.marca.toLowerCase()));
    if (veiculoMencionado) {
      const clientesCompativeis = clientes.map(c => ({ cliente: c, match: calcularMatchClienteVeiculo(c, veiculoMencionado, macro) })).filter(x => x.match.score >= 50).sort((a, b) => b.match.score - a.match.score);
      const margem = ((veiculoMencionado.precoAtual - veiculoMencionado.valorCompra) / veiculoMencionado.valorCompra * 100);
      const analiseKm = analisarKm(veiculoMencionado.km, veiculoMencionado.ano);
      const idade = calcularIdadeVeiculo(veiculoMencionado.ano);
      
      let resposta = `🚗 **${veiculoMencionado.marca} ${veiculoMencionado.modelo} ${veiculoMencionado.ano}:**\n\n`;
      resposta += `• Status: ${getStatus(veiculoMencionado.diasPatio)} (${veiculoMencionado.diasPatio} dias)\n`;
      resposta += `• Idade: ${idade} ano(s)\n`;
      resposta += `• Km: ${veiculoMencionado.km.toLocaleString()} (esperado: ${analiseKm.kmEsperada.toLocaleString()})\n`;
      resposta += `• Análise km: ${analiseKm.descricao}\n`;
      resposta += `• Preço: R$ ${veiculoMencionado.precoAtual.toLocaleString()} | Margem: ${margem.toFixed(1)}%\n\n`;
      
      if (clientesCompativeis.length > 0) {
        resposta += `**Clientes compatíveis:**\n`;
        clientesCompativeis.slice(0, 3).forEach(x => { resposta += `• ${x.cliente.nome} (${x.match.score}%)\n`; });
      }
      if (veiculoMencionado.diasPatio > 60) resposta += `\n💡 Reduzir preço em ${veiculoMencionado.diasPatio > 90 ? '8' : '5'}%`;
      return { texto: resposta };
    }

    const clienteMencionado = clientes.find(c => msg.includes(c.nome.toLowerCase().split(' ')[0].toLowerCase()));
    if (clienteMencionado) {
      const veiculosCompativeis = inventario.map(v => ({ veiculo: v, match: calcularMatchClienteVeiculo(clienteMencionado, v, macro) })).filter(x => x.match.score >= 50).sort((a, b) => b.match.score - a.match.score);
      let resposta = `👤 **${clienteMencionado.nome}:**\n\n• Renda: R$ ${clienteMencionado.renda.toLocaleString()}/mês\n• Score: ${clienteMencionado.scoreCredito}\n• Busca: ${clienteMencionado.preferencia}\n• Recorrente: ${clienteMencionado.recorrente ? 'Sim ⭐' : 'Não'}\n\n`;
      if (veiculosCompativeis.length > 0) {
        resposta += `**Veículos:**\n`;
        veiculosCompativeis.slice(0, 3).forEach(x => {
          const kmIcon = x.match.analiseKm.status === 'excelente' ? '✨' : x.match.analiseKm.status === 'alta' ? '⚠️' : '✅';
          resposta += `• ${x.veiculo.marca} ${x.veiculo.modelo} - R$ ${x.veiculo.precoAtual.toLocaleString()} (${x.match.score}%) ${kmIcon}\n`;
        });
      }
      return { texto: resposta };
    }

    return { texto: `🤔 Não entendi. Tente: "oportunidades", "estoque", "km", "matches"`, sugestoes: ['Ver oportunidades', 'Análise de km', 'Analisar estoque'] };
  };

  return { processarMensagem, analisarEstoque, encontrarOportunidades, gerarInsightsDiarios };
};

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function MobIA() {
  const [tab, setTab] = useState('dashboard');
  const [inventario, setInventario] = useState(dadosIniciais.inventarioInicial);
  const [clientes, setClientes] = useState(dadosIniciais.clientesInicial);
  
  const [showModalVeiculo, setShowModalVeiculo] = useState(false);
  const [editandoVeiculo, setEditandoVeiculo] = useState(null);
  const [formVeiculo, setFormVeiculo] = useState({ marca: '', modelo: '', ano: 2024, cor: 'Branco', km: 0, categoria: 'popular', valorCompra: 0, precoAtual: 0, fipe: 0, demanda: 'media' });
  
  const [showModalCliente, setShowModalCliente] = useState(false);
  const [editandoCliente, setEditandoCliente] = useState(null);
  const [formCliente, setFormCliente] = useState({ nome: '', idade: 30, renda: 5000, scoreCredito: 700, preferencia: 'popular', formaPagamento: 'financiado', cidade: 'São Paulo', telefone: '', email: '', recorrente: false });
  const [clienteSelecionado, setClienteSelecionado] = useState(null);
  const [sugestoesCliente, setSugestoesCliente] = useState([]);
  
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleteType, setDeleteType] = useState(null);
  const [buscaCliente, setBuscaCliente] = useState('');

  const chatbotIA = criarChatbotIA(inventario, clientes, dadosIniciais.macro, dadosIniciais.estatisticas);
  const insights = chatbotIA.gerarInsightsDiarios();
  
  const [chat, setChat] = useState([{ id: 1, tipo: 'bot', txt: `👋 Olá! Sou a **Mob.IA v8** com cálculo de idade corrigido!\n\n${insights.slice(0, 2).map(i => `${i.icone} ${i.texto}`).join('\n\n')}\n\nComo posso ajudar?`, sugestoes: ['Ver oportunidades', 'Análise de km', 'Melhores matches'] }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => { chatRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chat]);
  useEffect(() => { if (clienteSelecionado) setSugestoesCliente(gerarSugestoesParaCliente(clienteSelecionado, inventario, dadosIniciais.macro)); }, [clienteSelecionado, inventario]);

  const totalEstoque = inventario.length;
  const valorTotal = inventario.reduce((sum, v) => sum + v.precoAtual, 0);
  const totalClientes = clientes.length;
  const criticos = inventario.filter(v => v.diasPatio > 90).length;

  const gerarIdVeiculo = () => 'VEI' + String(Date.now()).slice(-6);
  const abrirModalNovoVeiculo = () => { setEditandoVeiculo(null); setFormVeiculo({ marca: '', modelo: '', ano: 2024, cor: 'Branco', km: 0, categoria: 'popular', valorCompra: 0, precoAtual: 0, fipe: 0, demanda: 'media' }); setShowModalVeiculo(true); };
  const abrirModalEditarVeiculo = (v) => { setEditandoVeiculo(v.id); setFormVeiculo({ ...v }); setShowModalVeiculo(true); };
  const salvarVeiculo = () => {
    if (!formVeiculo.marca || !formVeiculo.modelo) { alert('Preencha Marca e Modelo'); return; }
    if (editandoVeiculo) setInventario(inv => inv.map(v => v.id === editandoVeiculo ? { ...formVeiculo, id: editandoVeiculo } : v));
    else setInventario(inv => [...inv, { ...formVeiculo, id: gerarIdVeiculo(), diasPatio: 0 }]);
    setShowModalVeiculo(false);
  };

  const gerarIdCliente = () => 'CLI' + String(Date.now()).slice(-6);
  const abrirModalNovoCliente = () => { setEditandoCliente(null); setFormCliente({ nome: '', idade: 30, renda: 5000, scoreCredito: 700, preferencia: 'popular', formaPagamento: 'financiado', cidade: 'São Paulo', telefone: '', email: '', recorrente: false }); setShowModalCliente(true); };
  const abrirModalEditarCliente = (c) => { setEditandoCliente(c.id); setFormCliente({ ...c }); setShowModalCliente(true); };
  const salvarCliente = () => {
    if (!formCliente.nome || !formCliente.renda) { alert('Preencha Nome e Renda'); return; }
    let novoCliente;
    if (editandoCliente) { setClientes(cls => cls.map(c => c.id === editandoCliente ? { ...formCliente, id: editandoCliente } : c)); novoCliente = { ...formCliente, id: editandoCliente }; }
    else { novoCliente = { ...formCliente, id: gerarIdCliente() }; setClientes(cls => [...cls, novoCliente]); }
    setShowModalCliente(false); setClienteSelecionado(novoCliente); setTab('clientes');
  };

  const excluirItem = () => {
    if (deleteType === 'veiculo') setInventario(inv => inv.filter(v => v.id !== confirmDelete));
    else if (deleteType === 'cliente') { setClientes(cls => cls.filter(c => c.id !== confirmDelete)); if (clienteSelecionado?.id === confirmDelete) setClienteSelecionado(null); }
    setConfirmDelete(null); setDeleteType(null);
  };

  const clientesFiltrados = clientes.filter(c => c.nome.toLowerCase().includes(buscaCliente.toLowerCase()));

  const TabBtn = ({ id, label, icon, badge }) => (
    <button onClick={() => setTab(id)} className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-all relative ${tab === id ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
      <span>{icon}</span><span className="hidden sm:inline text-sm">{label}</span>
      {badge > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{badge}</span>}
    </button>
  );

  const ScoreBar = ({ score }) => (
    <div className="flex items-center space-x-2">
      <div className="flex-1 bg-slate-700 rounded-full h-2">
        <div className={`h-2 rounded-full ${score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-blue-500' : score >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${score}%` }}></div>
      </div>
      <span className={`text-sm font-bold ${score >= 80 ? 'text-green-400' : score >= 60 ? 'text-blue-400' : score >= 40 ? 'text-yellow-400' : 'text-red-400'}`}>{score}%</span>
    </div>
  );

  const KmBadge = ({ veiculo }) => {
    const analise = analisarKm(veiculo.km, veiculo.ano);
    const icons = { excelente: '✨', normal: '✅', atencao: '⚠️', alta: '🔴' };
    const colors = { excelente: 'text-green-400', normal: 'text-slate-400', atencao: 'text-yellow-400', alta: 'text-red-400' };
    return <span className={`text-xs ${colors[analise.status]}`} title={`${analise.descricao} (esperado: ${analise.kmEsperada.toLocaleString()} km)`}>{icons[analise.status]} {veiculo.km.toLocaleString()} km</span>;
  };

  const ModalVeiculo = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-xl max-h-[90vh] overflow-y-auto">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-100">{editandoVeiculo ? 'Editar Veículo' : 'Novo Veículo'}</h2>
          <button onClick={() => setShowModalVeiculo(false)} className="p-1 hover:bg-slate-700 rounded"><X className="w-5 h-5 text-slate-400" /></button>
        </div>
        <div className="p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-sm text-slate-300 mb-1">Marca</label><select value={formVeiculo.marca} onChange={e => setFormVeiculo({ ...formVeiculo, marca: e.target.value, modelo: '' })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100"><option value="">Selecione...</option>{Object.keys(dadosIniciais.marcasModelos).map(m => <option key={m} value={m}>{m}</option>)}</select></div>
            <div><label className="block text-sm text-slate-300 mb-1">Modelo</label><select value={formVeiculo.modelo} onChange={e => setFormVeiculo({ ...formVeiculo, modelo: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" disabled={!formVeiculo.marca}><option value="">Selecione...</option>{formVeiculo.marca && dadosIniciais.marcasModelos[formVeiculo.marca]?.map(m => <option key={m} value={m}>{m}</option>)}</select></div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="block text-sm text-slate-300 mb-1">Ano</label><input type="number" value={formVeiculo.ano} onChange={e => setFormVeiculo({ ...formVeiculo, ano: parseInt(e.target.value) })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Km</label><input type="number" value={formVeiculo.km} onChange={e => setFormVeiculo({ ...formVeiculo, km: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Categoria</label><select value={formVeiculo.categoria} onChange={e => setFormVeiculo({ ...formVeiculo, categoria: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100"><option value="popular">Popular</option><option value="medio">Médio</option><option value="suv">SUV</option><option value="premium">Premium</option></select></div>
          </div>
          {formVeiculo.ano > 0 && formVeiculo.km > 0 && (
            <div className="p-3 bg-slate-700/50 rounded-lg text-sm text-slate-300">
              <strong>Análise:</strong> {(() => { const a = analisarKm(formVeiculo.km, formVeiculo.ano); return `${a.descricao} (esperado: ${a.kmEsperada.toLocaleString()} km)`; })()}
            </div>
          )}
          <div className="grid grid-cols-3 gap-3">
            <div><label className="block text-sm text-slate-300 mb-1">Compra</label><input type="number" value={formVeiculo.valorCompra} onChange={e => setFormVeiculo({ ...formVeiculo, valorCompra: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Preço</label><input type="number" value={formVeiculo.precoAtual} onChange={e => setFormVeiculo({ ...formVeiculo, precoAtual: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Fipe</label><input type="number" value={formVeiculo.fipe} onChange={e => setFormVeiculo({ ...formVeiculo, fipe: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
          </div>
        </div>
        <div className="p-4 border-t border-slate-700 flex justify-end space-x-3">
          <button onClick={() => setShowModalVeiculo(false)} className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg text-sm">Cancelar</button>
          <button onClick={salvarVeiculo} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium flex items-center"><Save className="w-4 h-4 mr-2" />Salvar</button>
        </div>
      </div>
    </div>
  );

  const ModalCliente = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-100">{editandoCliente ? 'Editar Cliente' : 'Novo Cliente'}</h2>
          <button onClick={() => setShowModalCliente(false)} className="p-1 hover:bg-slate-700 rounded"><X className="w-5 h-5 text-slate-400" /></button>
        </div>
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-slate-300 mb-1">Nome *</label><input type="text" value={formCliente.nome} onChange={e => setFormCliente({ ...formCliente, nome: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Idade</label><input type="number" value={formCliente.idade} onChange={e => setFormCliente({ ...formCliente, idade: parseInt(e.target.value) || 30 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-slate-300 mb-1">Renda Mensal *</label><input type="number" value={formCliente.renda} onChange={e => setFormCliente({ ...formCliente, renda: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Score Crédito</label><input type="number" value={formCliente.scoreCredito} onChange={e => setFormCliente({ ...formCliente, scoreCredito: parseInt(e.target.value) || 700 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-slate-300 mb-1">Preferência</label><select value={formCliente.preferencia} onChange={e => setFormCliente({ ...formCliente, preferencia: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100"><option value="popular">Popular</option><option value="medio">Médio</option><option value="suv">SUV</option></select></div>
            <div><label className="block text-sm text-slate-300 mb-1">Pagamento</label><select value={formCliente.formaPagamento} onChange={e => setFormCliente({ ...formCliente, formaPagamento: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100"><option value="vista">À Vista</option><option value="financiado">Financiado</option></select></div>
          </div>
          <label className="flex items-center space-x-2 cursor-pointer"><input type="checkbox" checked={formCliente.recorrente} onChange={e => setFormCliente({ ...formCliente, recorrente: e.target.checked })} className="w-4 h-4 rounded" /><span className="text-sm text-slate-300">Cliente recorrente</span></label>
        </div>
        <div className="p-4 border-t border-slate-700 flex justify-end space-x-3">
          <button onClick={() => setShowModalCliente(false)} className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg text-sm">Cancelar</button>
          <button onClick={salvarCliente} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium flex items-center"><Save className="w-4 h-4 mr-2" />Salvar</button>
        </div>
      </div>
    </div>
  );

  const ConfirmDeleteModal = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-red-700 p-6 max-w-sm">
        <h3 className="text-lg font-bold text-slate-100 mb-4">Confirmar Exclusão?</h3>
        <div className="flex justify-end space-x-3">
          <button onClick={() => { setConfirmDelete(null); setDeleteType(null); }} className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg text-sm">Cancelar</button>
          <button onClick={excluirItem} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm flex items-center"><Trash2 className="w-4 h-4 mr-2" />Excluir</button>
        </div>
      </div>
    </div>
  );

  const Dashboard = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/30 border border-blue-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Veículos</p><p className="text-xl font-bold text-blue-400">{totalEstoque}</p></div>
        <div className="bg-gradient-to-br from-green-900/30 to-green-800/30 border border-green-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Valor Estoque</p><p className="text-xl font-bold text-green-400">R$ {(valorTotal/1000000).toFixed(1)}M</p></div>
        <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/30 border border-purple-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Clientes</p><p className="text-xl font-bold text-purple-400">{totalClientes}</p></div>
        <div className="bg-gradient-to-br from-red-900/30 to-red-800/30 border border-red-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Críticos</p><p className="text-xl font-bold text-red-400">{criticos}</p></div>
      </div>

      <div className="bg-gradient-to-r from-orange-900/20 to-yellow-900/20 border border-orange-700 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-orange-300 mb-3 flex items-center"><Lightbulb className="w-4 h-4 mr-2" />Insights de Hoje</h3>
        <div className="space-y-2">{insights.map((i, idx) => <div key={idx} className="flex items-start space-x-2 text-sm"><span>{i.icone}</span><span className="text-slate-300">{i.texto}</span></div>)}</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
          <h3 className="text-sm font-semibold text-slate-100 mb-3">📊 Vendas Mensais</h3>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={dadosIniciais.vendasMensais}>
              <defs><linearGradient id="cv" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#F97316" stopOpacity={0.4}/><stop offset="95%" stopColor="#F97316" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="mes" stroke="#9CA3AF" fontSize={10} />
              <YAxis stroke="#9CA3AF" fontSize={10} />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', fontSize: '11px' }} />
              <Area type="monotone" dataKey="vendas" stroke="#F97316" fill="url(#cv)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
          <h3 className="text-sm font-semibold text-slate-100 mb-3">⚡ Ações Rápidas</h3>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setTab('chat')} className="p-3 bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-700 rounded-lg text-left hover:border-purple-500"><Bot className="w-5 h-5 text-purple-400 mb-1" /><p className="text-slate-200 text-sm font-medium">Chat IA</p><p className="text-xs text-slate-400">Oportunidades</p></button>
            <button onClick={abrirModalNovoCliente} className="p-3 bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-700 rounded-lg text-left hover:border-green-500"><Plus className="w-5 h-5 text-green-400 mb-1" /><p className="text-slate-200 text-sm font-medium">Novo Cliente</p><p className="text-xs text-slate-400">Cadastrar</p></button>
            <button onClick={abrirModalNovoVeiculo} className="p-3 bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border border-blue-700 rounded-lg text-left hover:border-blue-500"><Car className="w-5 h-5 text-blue-400 mb-1" /><p className="text-slate-200 text-sm font-medium">Novo Veículo</p><p className="text-xs text-slate-400">Adicionar</p></button>
            <button onClick={() => setTab('clientes')} className="p-3 bg-gradient-to-r from-orange-900/30 to-red-900/30 border border-orange-700 rounded-lg text-left hover:border-orange-500"><Target className="w-5 h-5 text-orange-400 mb-1" /><p className="text-slate-200 text-sm font-medium">Ver Matches</p><p className="text-xs text-slate-400">Cliente + Veículo</p></button>
          </div>
        </div>
      </div>
    </div>
  );

  const Clientes = () => (
    <div className="space-y-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-3 flex flex-wrap items-center gap-3">
        <button onClick={abrirModalNovoCliente} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium flex items-center"><Plus className="w-4 h-4 mr-2" />Novo Cliente</button>
        <div className="flex-1 min-w-[200px]"><div className="relative"><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={buscaCliente} onChange={e => setBuscaCliente(e.target.value)} placeholder="Buscar..." className="w-full pl-9 pr-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 text-sm" /></div></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
          <h3 className="text-sm font-semibold text-slate-100 mb-3 flex items-center"><Users className="w-4 h-4 mr-2 text-purple-400" />Clientes ({clientesFiltrados.length})</h3>
          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {clientesFiltrados.map(c => (
              <div key={c.id} onClick={() => setClienteSelecionado(c)} className={`p-3 rounded-lg border cursor-pointer transition-all ${clienteSelecionado?.id === c.id ? 'bg-purple-900/30 border-purple-500' : 'bg-slate-700/30 border-slate-600 hover:border-slate-500'}`}>
                <div className="flex items-center justify-between">
                  <p className="text-slate-100 font-medium text-sm">{c.nome}</p>
                  <div className="flex gap-1">
                    <button onClick={(e) => { e.stopPropagation(); abrirModalEditarCliente(c); }} className="p-1 bg-blue-900/30 rounded text-blue-300"><Edit3 className="w-3 h-3" /></button>
                    <button onClick={(e) => { e.stopPropagation(); setConfirmDelete(c.id); setDeleteType('cliente'); }} className="p-1 bg-red-900/30 rounded text-red-300"><Trash2 className="w-3 h-3" /></button>
                  </div>
                </div>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className="text-green-400">R$ {c.renda.toLocaleString()}/mês</span>
                  <span className="text-slate-400">{c.preferencia}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {clienteSelecionado ? (
            <>
              <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-700 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-purple-800 rounded-full flex items-center justify-center"><User className="w-6 h-6 text-purple-300" /></div>
                    <div><h2 className="text-lg font-bold text-slate-100">{clienteSelecionado.nome}</h2><p className="text-sm text-slate-400">{clienteSelecionado.segmento} • {clienteSelecionado.cidade}</p></div>
                  </div>
                  <div className="text-right"><p className="text-green-400 font-bold">R$ {clienteSelecionado.renda.toLocaleString()}/mês</p><p className="text-xs text-slate-400">Score: {clienteSelecionado.scoreCredito}</p></div>
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
                <h3 className="text-sm font-semibold text-slate-100 mb-4 flex items-center"><Sparkles className="w-4 h-4 mr-2 text-yellow-400" />Veículos Recomendados</h3>
                {sugestoesCliente.length > 0 ? (
                  <div className="space-y-3">
                    {sugestoesCliente.map((sug, i) => (
                      <div key={i} className={`bg-slate-700/30 rounded-lg p-3 border-l-4 ${sug.score >= 80 ? 'border-green-500' : sug.score >= 60 ? 'border-blue-500' : 'border-yellow-500'}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-slate-100 font-medium">{sug.veiculo.marca} {sug.veiculo.modelo} {sug.veiculo.ano}</p>
                            <div className="flex items-center space-x-2 text-xs text-slate-400"><span>{sug.veiculo.diasPatio} dias</span><span>•</span><KmBadge veiculo={sug.veiculo} /></div>
                          </div>
                          <div className="text-right"><p className="text-green-400 font-bold">R$ {sug.precos.vista.toLocaleString()}</p><p className="text-xs text-slate-400">à vista (-{sug.precos.descontoVista}%)</p></div>
                        </div>
                        <div className="mt-2"><ScoreBar score={sug.score} /></div>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-center text-slate-400 py-4">Nenhum veículo compatível</p>}
              </div>
            </>
          ) : <div className="bg-slate-800 rounded-xl border border-slate-700 p-8 text-center"><Users className="w-16 h-16 mx-auto text-slate-600 mb-4" /><p className="text-slate-400">Selecione um cliente</p></div>}
        </div>
      </div>
    </div>
  );

  const Estoque = () => (
    <div className="space-y-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-3 flex flex-wrap items-center gap-3">
        <button onClick={abrirModalNovoVeiculo} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium flex items-center"><Plus className="w-4 h-4 mr-2" />Novo Veículo</button>
        <span className="text-slate-400 text-sm">{totalEstoque} veículos</span>
      </div>
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-700/50"><tr><th className="px-3 py-2 text-left text-xs text-slate-300">Veículo</th><th className="px-3 py-2 text-left text-xs text-slate-300">Km</th><th className="px-3 py-2 text-left text-xs text-slate-300">Dias</th><th className="px-3 py-2 text-left text-xs text-slate-300">Preço</th><th className="px-3 py-2 text-left text-xs text-slate-300">Ações</th></tr></thead>
          <tbody className="divide-y divide-slate-700">
            {inventario.map(v => (
              <tr key={v.id} className="hover:bg-slate-700/30">
                <td className="px-3 py-2"><p className="text-slate-100 font-medium">{v.marca} {v.modelo}</p><p className="text-xs text-slate-400">{v.ano} • {v.categoria}</p></td>
                <td className="px-3 py-2"><KmBadge veiculo={v} /></td>
                <td className="px-3 py-2"><span className={v.diasPatio > 90 ? 'text-red-400' : v.diasPatio > 60 ? 'text-yellow-400' : 'text-slate-200'}>{v.diasPatio}</span></td>
                <td className="px-3 py-2 text-green-400">R$ {v.precoAtual.toLocaleString()}</td>
                <td className="px-3 py-2">
                  <div className="flex gap-1">
                    <button onClick={() => abrirModalEditarVeiculo(v)} className="p-1.5 bg-blue-900/30 border border-blue-700 rounded text-blue-300"><Edit3 className="w-3 h-3" /></button>
                    <button onClick={() => { setConfirmDelete(v.id); setDeleteType('veiculo'); }} className="p-1.5 bg-red-900/30 border border-red-700 rounded text-red-300"><Trash2 className="w-3 h-3" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const ChatIA = () => {
    const enviar = (mensagem) => {
      const msg = mensagem || input;
      if (!msg.trim()) return;
      setChat(prev => [...prev, { id: prev.length + 1, tipo: 'user', txt: msg }]);
      setInput('');
      setTyping(true);
      setTimeout(() => {
        const resposta = chatbotIA.processarMensagem(msg);
        setChat(prev => [...prev, { id: prev.length + 1, tipo: 'bot', txt: resposta.texto, sugestoes: resposta.sugestoes }]);
        setTyping(false);
      }, 800 + Math.random() * 700);
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[calc(100vh-200px)]">
        <div className="lg:col-span-2 bg-slate-800 rounded-xl border border-slate-700 flex flex-col">
          <div className="p-4 border-b border-slate-700 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center"><Bot className="w-5 h-5 text-white" /></div>
              <div><h3 className="text-slate-100 font-semibold">Mob.IA Assistente</h3><p className="text-xs text-green-400">v8 • Idade Corrigida</p></div>
            </div>
            <button onClick={() => setChat([{ id: 1, tipo: 'bot', txt: '👋 Chat reiniciado!', sugestoes: ['Ver oportunidades', 'Análise de km', 'Analisar estoque'] }])} className="p-2 hover:bg-slate-700 rounded-lg"><RefreshCw className="w-4 h-4 text-slate-400" /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chat.map(m => (
              <div key={m.id} className={`flex ${m.tipo === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className="max-w-[85%]">
                  <div className={`rounded-2xl px-4 py-3 ${m.tipo === 'user' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white' : 'bg-slate-700 text-slate-100'}`}>
                    <div className="text-sm whitespace-pre-wrap">{m.txt}</div>
                  </div>
                  {m.sugestoes && m.tipo === 'bot' && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.sugestoes.map((sug, i) => <button key={i} onClick={() => enviar(sug)} className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-full text-xs text-slate-300">{sug}</button>)}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && <div className="flex justify-start"><div className="bg-slate-700 rounded-2xl px-4 py-3"><div className="flex space-x-1"><div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div><div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div><div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div></div></div></div>}
            <div ref={chatRef} />
          </div>

          <div className="p-4 border-t border-slate-700">
            <div className="flex space-x-2">
              <input value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && enviar()} className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-orange-500" placeholder="Pergunte sobre oportunidades, km, estoque..." />
              <button onClick={() => enviar()} className="px-4 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-xl"><Send className="w-5 h-5" /></button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
            <h3 className="text-sm font-semibold text-slate-100 mb-3 flex items-center"><Lightbulb className="w-4 h-4 mr-2 text-yellow-400" />Insights</h3>
            <div className="space-y-3">{insights.map((i, idx) => <div key={idx} className="p-3 bg-slate-700/50 rounded-lg"><div className="flex items-start space-x-2"><span>{i.icone}</span><p className="text-xs text-slate-300">{i.texto}</p></div></div>)}</div>
          </div>

          <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
            <h3 className="text-sm font-semibold text-slate-100 mb-3 flex items-center"><Zap className="w-4 h-4 mr-2 text-orange-400" />Perguntas Rápidas</h3>
            <div className="space-y-2">
              {['Quais oportunidades?', 'Análise de km', 'Como está o estoque?', 'Veículos críticos', 'Melhores matches'].map((p, i) => <button key={i} onClick={() => enviar(p)} className="w-full p-2 text-left text-xs bg-slate-700/50 hover:bg-slate-700 rounded-lg text-slate-300">{p}</button>)}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {showModalVeiculo && <ModalVeiculo />}
      {showModalCliente && <ModalCliente />}
      {confirmDelete && <ConfirmDeleteModal />}
      
      <div className="bg-slate-800/80 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg"><span className="text-white font-bold text-xs">M.IA</span></div>
              <div><h1 className="text-xl font-bold"><span className="text-orange-400">Mob</span><span className="text-orange-400 animate-pulse">.</span><span className="text-red-400">IA</span></h1><p className="text-xs text-slate-400">v8 • Idade Corrigida</p></div>
            </div>
            <div className="flex items-center space-x-1 px-2 py-1 bg-green-900/30 border border-green-700 rounded"><div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div><span className="text-xs text-green-400">Online</span></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-2 mb-4">
          <TabBtn id="dashboard" label="Dashboard" icon="📊" />
          <TabBtn id="chat" label="Chat IA" icon="🤖" badge={insights.length} />
          <TabBtn id="clientes" label="Clientes" icon="👥" badge={totalClientes} />
          <TabBtn id="estoque" label="Estoque" icon="🚗" badge={criticos} />
        </div>

        {tab === 'dashboard' && <Dashboard />}
        {tab === 'chat' && <ChatIA />}
        {tab === 'clientes' && <Clientes />}
        {tab === 'estoque' && <Estoque />}
      </div>
    </div>
  );
}
