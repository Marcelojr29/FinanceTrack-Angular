export interface Transaction {
    id: string;
    type: 'income' | 'expense';
    description: string;
    amount: number;
    categoryId: string;
    date: Date;
    notes?: string;
    createdAt: Date;
    updatedAt?: Date;
}

export interface TransactionFilter {
    type: 'all' | 'income' | 'expense';
    startDate?: Date;
    endDate?: Date;
    categoryId?: string;
    searchTerm?: string;
}

export interface TransactionSummary {
    totalIncome: number;
    totalExpense: number;
    balance: number;
    transactionCount: number;
}
