export const APP_CONSTANTS = {
  // Regras de validação que uso nos formulários
  VALIDATION: {
    MIN_DESCRIPTION_LENGTH: 3,
    MAX_DESCRIPTION_LENGTH: 100,
    MAX_NOTES_LENGTH: 500,
    MIN_AMOUNT: 0.01,
    MAX_AMOUNT: 999999.99,
    MAX_DECIMALS: 2
  },

  // Configurações da paginação das tabelas
  PAGINATION: {
    PAGE_SIZE: 10,
    PAGE_SIZE_OPTIONS: [5, 10, 25, 50, 100]
  },

  // Duração dos snackbars (aquelas notificações que sobem na tela)
  SNACKBAR: {
    DURATION_SUCCESS: 2000,
    DURATION_ERROR: 3000,
    DURATION_INFO: 2500
  },

  // Todas as mensagens do sistema organizadas aqui pra não ficar espalhado no código
  MESSAGES: {
    SUCCESS: {
      TRANSACTION_ADDED: 'Transação adicionada com sucesso!',
      TRANSACTION_UPDATED: 'Transação atualizada com sucesso!',
      TRANSACTION_DELETED: 'Transação excluída com sucesso!',
      EXPORT_SUCCESS: 'Dados exportados com sucesso!',
      DATA_LOADED: 'Dados carregados com sucesso!'
    },
    ERROR: {
      TRANSACTION_ADD: 'Erro ao adicionar transação. Tente novamente.',
      TRANSACTION_UPDATE: 'Erro ao atualizar transação. Tente novamente.',
      TRANSACTION_DELETE: 'Erro ao excluir transação. Tente novamente.',
      TRANSACTION_LOAD: 'Erro ao carregar transações. Tente novamente.',
      TRANSACTION_NOT_FOUND: 'Transação não encontrada.',
      CATEGORIES_LOAD: 'Erro ao carregar categorias.',
      DASHBOARD_LOAD: 'Erro ao carregar dashboard.',
      EXPORT_ERROR: 'Erro ao exportar dados. Tente novamente.',
      INVALID_FORM: 'Por favor, preencha todos os campos obrigatórios.',
      FUTURE_DATE: 'A data não pode ser futura.',
      INVALID_AMOUNT: 'Valor inválido.'
    },
    CONFIRM: {
      DELETE_TRANSACTION: 'Tem certeza que deseja excluir esta transação?'
    },
    INFO: {
      NO_DATA: 'Nenhum dado disponível',
      NO_TRANSACTIONS: 'Nenhuma transação encontrada',
      LOADING: 'Carregando...'
    }
  },

  // Gráficos
  CHARTS: {
    COLORS: {
      PRIMARY: '#3F51B5',
      ACCENT: '#FF4081',
      SUCCESS: '#4CAF50',
      DANGER: '#F44336',
      WARNING: '#FF9800',
      INFO: '#2196F3'
    },
    ANIMATIONS: {
      DURATION: 750,
      EASING: 'easeInOutQuart'
    }
  },

  // Formatos
  FORMATS: {
    DATE: 'DD/MM/YYYY',
    DATE_TIME: 'DD/MM/YYYY HH:mm',
    MONTH_YEAR: 'MMM/YYYY',
    CURRENCY: 'R$'
  },

  // Filtros padrão
  DEFAULT_FILTERS: {
    TYPE: 'all' as const,
    PERIOD: 'currentMonth' as const
  }
};
