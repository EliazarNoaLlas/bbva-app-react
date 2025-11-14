import { create } from 'zustand'

export const useAccountStore = create((set) => ({
  accounts: [],
  selectedAccount: null,
  loading: false,
  
  setAccounts: (accounts) => set({ accounts }),
  
  setSelectedAccount: (account) => set({ selectedAccount: account }),
  
  setLoading: (loading) => set({ loading }),
  
  getAccountById: (accountId) => (state) => 
    state.accounts.find(acc => acc.id === accountId),
}))





