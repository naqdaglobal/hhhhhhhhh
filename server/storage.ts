import {
  type Category,
  type InsertCategory,
  type Transaction,
  type InsertTransaction,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  deleteCategory(id: string): Promise<void>;

  getTransactions(): Promise<Transaction[]>;
  getTransaction(id: string): Promise<Transaction | undefined>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  deleteTransaction(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private categories: Map<string, Category>;
  private transactions: Map<string, Transaction>;

  constructor() {
    this.categories = new Map();
    this.transactions = new Map();
    this.initializeDefaultCategories();
  }

  private initializeDefaultCategories() {
    const defaultCategories: InsertCategory[] = [
      { name: "Salary", type: "income", color: "#10b981", icon: "DollarSign" },
      { name: "Freelance", type: "income", color: "#3b82f6", icon: "Briefcase" },
      { name: "Investment", type: "income", color: "#8b5cf6", icon: "TrendingUp" },
      { name: "Groceries", type: "expense", color: "#ef4444", icon: "ShoppingCart" },
      { name: "Transportation", type: "expense", color: "#f59e0b", icon: "Car" },
      { name: "Utilities", type: "expense", color: "#06b6d4", icon: "Zap" },
      { name: "Entertainment", type: "expense", color: "#ec4899", icon: "Film" },
      { name: "Healthcare", type: "expense", color: "#14b8a6", icon: "Heart" },
      { name: "Dining", type: "expense", color: "#f97316", icon: "Coffee" },
    ];

    defaultCategories.forEach((cat) => {
      const id = randomUUID();
      this.categories.set(id, { ...cat, id });
    });
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }

  async deleteCategory(id: string): Promise<void> {
    this.categories.delete(id);
  }

  async getTransactions(): Promise<Transaction[]> {
    return Array.from(this.transactions.values());
  }

  async getTransaction(id: string): Promise<Transaction | undefined> {
    return this.transactions.get(id);
  }

  async createTransaction(
    insertTransaction: InsertTransaction
  ): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = {
      ...insertTransaction,
      id,
      amount: insertTransaction.amount,
      date: new Date(insertTransaction.date),
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async deleteTransaction(id: string): Promise<void> {
    this.transactions.delete(id);
  }
}

export const storage = new MemStorage();
