// API Service con mock data

import { 
  mockUser, 
  mockAccounts, 
  mockMovements, 
  mockBeneficiaries,
  mockLoans,
  mockPaymentServices,
  mockNotifications,
  mockInsights,
  mockOffers,
} from '../mocks/mockData'

// Simular delay de red para realismo
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

// Auth Service
export const authService = {
  async login(credentials) {
    await delay(800)
    
    // Simular validación
    if (credentials.email && credentials.password) {
      return {
        user: mockUser,
        tokens: {
          accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock',
          refreshToken: 'refresh_token_mock',
          expiresIn: 3600,
        }
      }
    }
    
    throw new Error('Credenciales inválidas')
  },
  
  async biometricLogin() {
    await delay(300)
    return {
      user: mockUser,
      tokens: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.biometric',
        refreshToken: 'refresh_token_biometric',
        expiresIn: 3600,
      }
    }
  },
  
  async send2FA(method) {
    await delay(500)
    return {
      success: true,
      method,
      message: `Código enviado vía ${method}`,
    }
  },
  
  async verify2FA(code) {
    await delay(400)
    if (code === '123456') {
      return { success: true }
    }
    throw new Error('Código inválido')
  },
  
  async logout() {
    await delay(200)
    return { success: true }
  },
}

// Account Service
export const accountService = {
  async getAccounts() {
    await delay(600)
    return mockAccounts
  },
  
  async getAccountById(accountId) {
    await delay(300)
    return mockAccounts.find(acc => acc.id === accountId) || null
  },
  
  async getBalance(accountId) {
    await delay(400)
    const account = mockAccounts.find(acc => acc.id === accountId)
    return account ? account.balance : 0
  },
  
  async getMovements(accountId, filters = {}) {
    await delay(700)
    return mockMovements.filter(mov => mov.accountId === accountId)
  },
  
  async downloadStatement(accountId, month) {
    await delay(1000)
    return {
      success: true,
      url: '/statements/2024-11.pdf',
      message: 'Estado de cuenta generado',
    }
  },
}

// Transaction Service
export const transactionService = {
  async transfer(transferData) {
    await delay(1200)
    
    // Validaciones
    const account = mockAccounts.find(acc => acc.id === transferData.fromAccountId)
    if (!account) {
      throw new Error('Cuenta de origen no encontrada')
    }
    
    if (account.availableBalance < transferData.amount) {
      throw new Error('Saldo insuficiente')
    }
    
    // Simular procesamiento exitoso
    return {
      transactionId: `TRF-${Date.now()}`,
      status: 'completed',
      message: 'Transferencia exitosa',
      timestamp: new Date().toISOString(),
      voucherUrl: '/vouchers/TRF-' + Date.now() + '.pdf',
    }
  },
  
  async scheduleTransfer(transferData) {
    await delay(800)
    return {
      scheduleId: `SCH-${Date.now()}`,
      status: 'scheduled',
      message: 'Transferencia programada exitosamente',
    }
  },
  
  async getBeneficiaries() {
    await delay(500)
    return mockBeneficiaries
  },
  
  async addBeneficiary(beneficiaryData) {
    await delay(600)
    return {
      beneficiaryId: `ben_${Date.now()}`,
      success: true,
      message: 'Beneficiario agregado',
    }
  },
}

// Payment Service
export const paymentService = {
  async getPaymentServices() {
    await delay(400)
    return mockPaymentServices
  },
  
  async payService(paymentData) {
    await delay(1000)
    return {
      paymentId: `PAY-${Date.now()}`,
      status: 'completed',
      message: 'Pago procesado exitosamente',
      timestamp: new Date().toISOString(),
    }
  },
  
  async consultDebt(serviceId) {
    await delay(600)
    return {
      amount: Math.random() * 200 + 50, // Random entre 50-250
      dueDate: '2024-11-20',
      referenceNumber: `REF-${serviceId}`,
    }
  },
}

// Loan Service
export const loanService = {
  async getLoans() {
    await delay(500)
    return mockLoans
  },
  
  async simulateLoan(params) {
    await delay(800)
    const { amount, term } = params
    const monthlyRate = 0.015 // 1.5% mensual
    const monthlyPayment = (amount * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                           (Math.pow(1 + monthlyRate, term) - 1)
    
    return {
      requestedAmount: amount,
      approvedAmount: amount,
      interestRate: 18.0,
      term,
      monthlyPayment: monthlyPayment.toFixed(2),
      totalPayment: (monthlyPayment * term).toFixed(2),
      totalInterest: (monthlyPayment * term - amount).toFixed(2),
    }
  },
  
  async applyForLoan(loanData) {
    await delay(1500)
    return {
      applicationId: `APP-${Date.now()}`,
      status: 'approved', // approved, pending, rejected
      message: 'Préstamo pre-aprobado! Revisa tu email para continuar',
      approvedAmount: loanData.amount,
    }
  },
}

// Notification Service
export const notificationService = {
  async getNotifications() {
    await delay(400)
    return mockNotifications
  },
  
  async markAsRead(notificationId) {
    await delay(200)
    return { success: true }
  },
  
  async markAllAsRead() {
    await delay(300)
    return { success: true }
  },
}

// Analytics Service
export const analyticsService = {
  async getInsights() {
    await delay(600)
    return mockInsights
  },
  
  async getOffers() {
    await delay(400)
    return mockOffers
  },
}

// Fraud Detection Service (Mock)
export const fraudService = {
  async analyzeTransaction(transactionData) {
    await delay(100) // Debe ser rápido (<100ms)
    
    // Simular análisis
    const riskScore = Math.random() * 0.5 // Mock: siempre bajo riesgo
    
    return {
      riskScore,
      decision: riskScore > 0.9 ? 'block' : riskScore > 0.7 ? 'review' : 'approve',
      confidence: 0.95,
      reasons: riskScore > 0.7 ? ['Monto inusual', 'Horario atípico'] : [],
    }
  },
}

// Chatbot Service
export const chatbotService = {
  async sendMessage(message) {
    await delay(800)
    
    // Simulador básico de respuestas
    const responses = {
      'hola': '¡Hola! Soy el asistente virtual de BBVA. ¿En qué puedo ayudarte?',
      'saldo': 'Tu saldo actual es S/ 25,847.50 en tu cuenta principal.',
      'transferir': 'Para realizar una transferencia, ve a la sección "Transferir" en el menú principal.',
      'default': 'Entiendo tu consulta. ¿Podrías ser más específico? Puedo ayudarte con: consultas de saldo, transferencias, pagos, préstamos.',
    }
    
    const lowerMessage = message.toLowerCase()
    const response = responses[lowerMessage] || responses.default
    
    return {
      message: response,
      timestamp: new Date().toISOString(),
    }
  },
}





