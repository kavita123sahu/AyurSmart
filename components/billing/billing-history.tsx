"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const billingHistory = [
  {
    id: 1,
    date: "2025-01-01",
    description: "Pro Plan - Monthly",
    amount: "₹299",
    status: "paid",
    invoiceId: "INV-001",
  },
  {
    id: 2,
    date: "2024-12-01",
    description: "Pro Plan - Monthly",
    amount: "₹299",
    status: "paid",
    invoiceId: "INV-002",
  },
  {
    id: 3,
    date: "2024-11-01",
    description: "Pro Plan - Monthly",
    amount: "₹299",
    status: "paid",
    invoiceId: "INV-003",
  },
]

export function BillingHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Billing History</CardTitle>
        <CardDescription>Your recent transactions and invoices</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-sm">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">Description</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">Amount</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {billingHistory.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 text-sm">{new Date(item.date).toLocaleDateString()}</td>
                  <td className="py-3 px-4 text-sm">{item.description}</td>
                  <td className="py-3 px-4 font-semibold">{item.amount}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded font-semibold">
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <a href="#" className="text-primary hover:underline text-sm">
                      {item.invoiceId}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
