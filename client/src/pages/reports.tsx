import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { type Transaction, type Category } from "@shared/schema";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

export default function Reports() {
  const [timeRange, setTimeRange] = useState("12");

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

  const isLoading = transactionsLoading || categoriesLoading;

  const getMonthlyData = (months: number) => {
    const data = [];
    const now = new Date();

    for (let i = months - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthName = date.toLocaleDateString("en-US", { month: "short" });
      const year = date.getFullYear();
      const month = date.getMonth();

      const monthTransactions = transactions.filter((t) => {
        const tDate = new Date(t.date);
        return tDate.getMonth() === month && tDate.getFullYear() === year;
      });

      const income = monthTransactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

      const expenses = monthTransactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

      data.push({
        month: `${monthName} ${year.toString().slice(2)}`,
        Income: income,
        Expenses: expenses,
        Net: income - expenses,
      });
    }

    return data;
  };

  const getCategoryBreakdown = () => {
    return categories
      .map((cat) => {
        const total = transactions
          .filter((t) => t.categoryId === cat.id)
          .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

        return {
          name: cat.name,
          amount: total,
          type: cat.type,
        };
      })
      .filter((item) => item.amount > 0)
      .sort((a, b) => b.amount - a.amount);
  };

  const monthlyData = getMonthlyData(parseInt(timeRange));
  const categoryBreakdown = getCategoryBreakdown();

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

  const netSavings = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Reports</h1>
          <p className="text-muted-foreground mt-1">
            Analyze your financial trends and patterns
          </p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[180px]" data-testid="select-time-range">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3">Last 3 Months</SelectItem>
            <SelectItem value="6">Last 6 Months</SelectItem>
            <SelectItem value="12">Last 12 Months</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {isLoading ? (
          <>
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
          </>
        ) : (
          <>
            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Total Income
              </p>
              <p className="text-2xl font-bold font-mono text-chart-2">
                ${totalIncome.toFixed(2)}
              </p>
            </Card>
            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Total Expenses
              </p>
              <p className="text-2xl font-bold font-mono text-chart-3">
                ${totalExpenses.toFixed(2)}
              </p>
            </Card>
            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Net Savings
              </p>
              <p
                className={`text-2xl font-bold font-mono ${
                  netSavings >= 0 ? "text-chart-2" : "text-chart-3"
                }`}
              >
                ${netSavings.toFixed(2)}
              </p>
            </Card>
            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Savings Rate
              </p>
              <p
                className={`text-2xl font-bold font-mono ${
                  savingsRate >= 0 ? "text-chart-2" : "text-chart-3"
                }`}
              >
                {savingsRate.toFixed(1)}%
              </p>
            </Card>
          </>
        )}
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-medium mb-6">Income vs Expenses Trend</h3>
        {isLoading ? (
          <Skeleton className="h-80" />
        ) : (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="Income"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="Expenses"
                stroke="hsl(var(--chart-3))"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="Net"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </Card>

      <Card className="p-6">
        <h3 className="text-xl font-medium mb-6">Top Categories by Spending</h3>
        {isLoading ? (
          <Skeleton className="h-80" />
        ) : categoryBreakdown.length > 0 ? (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={categoryBreakdown.slice(0, 10)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Legend />
              <Bar dataKey="amount" fill="hsl(var(--chart-1))" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-80 flex items-center justify-center text-muted-foreground">
            No category data available
          </div>
        )}
      </Card>
    </div>
  );
}
