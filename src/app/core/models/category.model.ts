export interface Category {
    id: string;
    name: string;
    icon: string;
    color: string;
    type: 'income' | 'expense';
    budget?: number;
}

export const DEFAULT_CATEGORIES: Category[] = [
    { id: '1', name: 'Salário', icon: 'work', color: '#4CAF50', type: 'income' },
    { id: '2', name: 'Freelance', icon: 'laptop', color: '#2196F3', type: 'income' },
    { id: '3', name: 'Investimentos', icon: 'trending_up', color: '#9C2780', type: 'income' },
    { id: '4', name: 'Alimentação', icon: 'restaurant', color: '#FF5722', type: 'expense' },
    { id: '5', name: 'Transporte', icon: 'directions_car', color: '#FF9800', type: 'expense' },
    { id: '6', name: 'Saúde', icon: 'local_hospital', color: '#F44336', type: 'expense' },
    { id: '7', name: 'Lazer', icon: 'movie', color: '#E91E63', type: 'expense' },
    { id: '8', name: 'Moradia', icon: 'home', color: '#795548', type: 'expense' },
    { id: '9', name: 'Educação', icon: 'school', color: '#607D8B', type: 'expense' },
    { id: '10', name: 'Compras', icon: 'shopping_cart', color: '#FFC107', type: 'expense' }
];
