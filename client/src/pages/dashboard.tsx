import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/stat-card";
import { TransactionDialog } from "@/components/transaction-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { type Transaction, type Category } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { CategoryIcon } from "@/components/category-icon";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Dashboard() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: transactions = [], isLoading: transactionsLoading } = useQuery<
    Transaction[]
  >({
    queryKey: ["/api/transactions"],
  });

  const { data: categories = [], isLoading: categoriesLoading } = useQuery<
    Category[]
  >({
    queryKey: ["/api/categories"],
  });

  const addTransactionMutation = useMutation({
    mutationFn: async (values: any) => {
      return apiRequest("POST", "/api/transactions", values);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      setDialogOpen(false);
      toast({
        title: "Transaction added",
        description: "Your transaction has been recorded successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add transaction. Please try again.",
        variant: "destructive",
      });
    },
  });

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

  const balance = income - expenses;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyIncome = transactions
    .filter((t) => {
      const date = new Date(t.date);
      return (
        t.type === "income" &&
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

  const monthlyExpenses = transactions
    .filter((t) => {
      const date = new Date(t.date);
      return (
        t.type === "expense" &&
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

  const categoryExpenses = categories
    .filter((cat) => cat.type === "expense")
    .map((cat) => {
      const total = transactions
        .filter((t) => t.categoryId === cat.id && t.type === "expense")
        .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);
      return {
        name: cat.name,
        value: total,
        color: cat.color,
      };
    })
    .filter((item) => item.value > 0);

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const COLORS = categoryExpenses.map((item) => item.color);

  const isLoading = transactionsLoading || categoriesLoading;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Overview of your financial activity
          </p>
        </div>
        <Button
          onClick={() => setDialogOpen(true)}
          size="default"
          className="gap-2"
          data-testid="button-add-transaction"
        >
          <Plus className="h-4 w-4" />
          Add Transaction
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {isLoading ? (
          <>
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </>
        ) : (
          <>
            <StatCard
              title="Total Balance"
              value={`$${balance.toFixed(2)}`}
              icon={DollarSign}
              valueColor={balance >= 0 ? "text-chart-2" : "text-chart-3"}
              testId="card-balance"
            />
            <StatCard
              title="Monthly Income"
              value={`$${monthlyIncome.toFixed(2)}`}
              icon={TrendingUp}
              valueColor="text-chart-2"
              testId="card-income"
            />
            <StatCard
              title="Monthly Expenses"
              value={`$${monthlyExpenses.toFixed(2)}`}
              icon={TrendingDown}
              valueColor="text-chart-3"
              testId="card-expenses"
            />
          </>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-xl font-medium mb-4">Expense Breakdown</h3>
          {isLoading ? (
            <Skeleton className="h-64" />
          ) : categoryExpenses.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryExpenses}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryExpenses.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => `$${value.toFixed(2)}`}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              No expense data available
            </div>
          )}
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-medium mb-4">Monthly Comparison</h3>
          {isLoading ? (
            <Skeleton className="h-64" />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  {
                    name: "This Month",
                    Income: monthlyIncome,
                    Expenses: monthlyExpenses,
                  },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
                <Legend />
                <Bar dataKey="Income" fill="hsl(var(--chart-2))" />
                <Bar dataKey="Expenses" fill="hsl(var(--chart-3))" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-medium">Recent Transactions</h3>
          <Link href="/transactions">
            <Button variant="ghost" size="sm" data-testid="link-view-all">
              View All
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-16" />
            ))}
          </div>
        ) : recentTransactions.length > 0 ? (
          <div className="space-y-2">
            {recentTransactions.map((transaction) => {
              const category = categories.find(
                (cat) => cat.id === transaction.categoryId
              );
              return (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 rounded-md border hover-elevate"
                  data-testid={`transaction-${transaction.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-md flex items-center justify-center"
                      style={{ backgroundColor: `${category?.color || '#3b82f6'}20` }}
                    >
                      <CategoryIcon
                        iconName={category?.icon || "DollarSign"}
                        className="h-5 w-5"
                        style={{ color: category?.color || '#3b82f6' }}
                      />
                    </div>
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(transaction.date).toLocaleDateString()} •{" "}
                        {category?.name}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`font-mono font-bold text-lg ${
                      transaction.type === "income"
                        ? "text-chart-2"
                        : "text-chart-3"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}$
                    {parseFloat(transaction.amount.toString()).toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p>No transactions yet</p>
            <p className="text-sm mt-1">
              Click "Add Transaction" to get started
            </p>
          </div>
        )}
      </Card>

      <TransactionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={(values) => addTransactionMutation.mutate(values)}
        categories={categories}
        isPending={addTransactionMutation.isPending}
      />
    </div>
  );
}
