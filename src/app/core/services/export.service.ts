import { Injectable } from '@angular/core';
import { Transaction } from '../models/transaction.model';
import { Category } from '../models/category.model';
import * as Papa from 'papaparse';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import moment from 'moment';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  /**
   * Converte as transações pra CSV e faz o download
   */
  exportToCSV(transactions: Transaction[], categories: Category[], filename: string = 'transacoes'): void {
    const data = transactions.map(t => {
      const category = categories.find(c => c.id === t.categoryId);
      return {
        'Data': moment(t.date).format('DD/MM/YYYY'),
        'Descrição': t.description,
        'Tipo': t.type === 'income' ? 'Receita' : 'Despesa',
        'Categoria': category?.name || 'Sem categoria',
        'Valor': t.amount.toFixed(2),
        'Observações': t.notes || ''
      };
    });

    const csv = Papa.unparse(data, {
      quotes: true,
      delimiter: ';',
      header: true
    });

    this.downloadFile(csv, `${filename}.csv`, 'text/csv;charset=utf-8;');
  }

  /**
   * Gera um PDF bonitinho com todas as transações e o resumo
   */
  exportToPDF(
    transactions: Transaction[],
    categories: Category[],
    summary: { totalIncome: number; totalExpense: number; balance: number },
    filename: string = 'relatorio-financeiro'
  ): void {
    const doc = new jsPDF();

    // Cabeçalho
    doc.setFontSize(18);
    doc.setTextColor(63, 81, 181);
    doc.text('FinanceTrack Solutions', 14, 20);

    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('Relatório Financeiro', 14, 30);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Gerado em: ${moment().format('DD/MM/YYYY HH:mm')}`, 14, 37);

    // Tabela com o resumo financeiro do período
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text('Resumo do Período', 14, 50);

    const summaryData = [
      ['Total de Receitas', `R$ ${summary.totalIncome.toFixed(2)}`],
      ['Total de Despesas', `R$ ${summary.totalExpense.toFixed(2)}`],
      ['Saldo', `R$ ${summary.balance.toFixed(2)}`]
    ];

    autoTable(doc, {
      startY: 55,
      head: [['Descrição', 'Valor']],
      body: summaryData,
      theme: 'grid',
      headStyles: { fillColor: [63, 81, 181] },
      margin: { left: 14 }
    });

    // Listagem detalhada de todas as transações
    doc.setFontSize(12);
    doc.text('Transações', 14, (doc as any).lastAutoTable.finalY + 15);

    const transactionsData = transactions.map(t => {
      const category = categories.find(c => c.id === t.categoryId);
      return [
        moment(t.date).format('DD/MM/YYYY'),
        t.description,
        t.type === 'income' ? 'Receita' : 'Despesa',
        category?.name || 'Sem categoria',
        `R$ ${t.amount.toFixed(2)}`
      ];
    });

    autoTable(doc, {
      startY: (doc as any).lastAutoTable.finalY + 20,
      head: [['Data', 'Descrição', 'Tipo', 'Categoria', 'Valor']],
      body: transactionsData,
      theme: 'striped',
      headStyles: { fillColor: [63, 81, 181] },
      margin: { left: 14 },
      styles: { fontSize: 9 }
    });

    // Rodapé com a numeração das páginas
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(
        `Página ${i} de ${pageCount}`,
        doc.internal.pageSize.getWidth() / 2,
        doc.internal.pageSize.getHeight() - 10,
        { align: 'center' }
      );
    }

    doc.save(`${filename}.pdf`);
  }

  /**
   * Gera um PDF com o resumo do dashboard e a distribuição por categoria
   */
  exportDashboardPDF(
    summary: any,
    categories: Category[],
    filename: string = 'dashboard-financeiro'
  ): void {
    const doc = new jsPDF();

    // Cabeçalho
    doc.setFontSize(18);
    doc.setTextColor(63, 81, 181);
    doc.text('FinanceTrack Solutions', 14, 20);

    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('Dashboard Financeiro', 14, 30);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Gerado em: ${moment().format('DD/MM/YYYY HH:mm')}`, 14, 37);

    // Tabela com os totais principais (receitas, despesas, saldo)
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text('Resumo Geral', 14, 50);

    const summaryData = [
      ['Total de Receitas', `R$ ${summary.totalIncome.toFixed(2)}`],
      ['Total de Despesas', `R$ ${summary.totalExpense.toFixed(2)}`],
      ['Saldo Atual', `R$ ${summary.balance.toFixed(2)}`]
    ];

    autoTable(doc, {
      startY: 55,
      head: [['Métrica', 'Valor']],
      body: summaryData,
      theme: 'grid',
      headStyles: { fillColor: [63, 81, 181] }
    });

    // Se tiver dados de categoria, monto uma tabela separada pra isso
    if (summary.categoryBreakdown && summary.categoryBreakdown.length > 0) {
      doc.text('Distribuição por Categoria', 14, (doc as any).lastAutoTable.finalY + 15);

      const categoryData = summary.categoryBreakdown.map((item: any) => [
        item.category.name,
        `R$ ${item.total.toFixed(2)}`,
        `${item.percentage.toFixed(1)}%`
      ]);

      autoTable(doc, {
        startY: (doc as any).lastAutoTable.finalY + 20,
        head: [['Categoria', 'Total', 'Percentual']],
        body: categoryData,
        theme: 'striped',
        headStyles: { fillColor: [63, 81, 181] }
      });
    }

    doc.save(`${filename}.pdf`);
  }

  /**
   * Helper para download de arquivo
   */
  private downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(link.href);
  }
}
