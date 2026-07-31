'use client';

import { useState } from 'react';
import type { Order } from '@/types';
import { ORDER_STATUSES } from '@/types';

const statusStyles: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-amber-100 text-amber-700',
  completed: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
};

function formatDate(value: string): string {
  try {
    return new Date(value).toLocaleString();
  } catch {
    return value;
  }
}

export default function OrdersManager({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    }
  };

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
        <svg className="w-14 h-14 mx-auto text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
        <p className="text-slate-500 text-sm">No orders yet.</p>
        <p className="text-slate-400 text-xs mt-1">Checkout submissions will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const isOpen = expanded[order.id];
        const totalQty = order.items.reduce((sum, i) => sum + i.quantity, 0);
        return (
          <div key={order.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <button
              onClick={() => setExpanded((prev) => ({ ...prev, [order.id]: !prev[order.id] }))}
              className="w-full flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 text-left hover:bg-slate-50 transition-colors"
            >
              <span className="font-mono text-sm font-semibold text-slate-800">{order.id}</span>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[order.status] || 'bg-slate-100 text-slate-600'}`}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
              <span className="text-sm text-slate-600">{order.fullName}</span>
              <span className="text-xs text-slate-500">{totalQty} item{totalQty === 1 ? '' : 's'}</span>
              <span className="text-xs text-slate-400 ml-auto">{formatDate(order.createdAt)}</span>
              <svg className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>

            {isOpen && (
              <div className="border-t border-slate-200 px-5 py-5 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-5">
                  <div>
                    <h3 className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-2">Items</h3>
                    <ul className="divide-y divide-slate-100 border border-slate-100 rounded-lg">
                      {order.items.map((item) => (
                        <li key={item.productId} className="flex justify-between items-center px-4 py-2.5">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-800 truncate">{item.name}</p>
                            <p className="text-xs text-slate-500 font-mono">Model: {item.model}</p>
                          </div>
                          <span className="text-sm font-semibold text-slate-700 shrink-0 ml-3">x{item.quantity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">Contact</h3>
                      <p className="text-sm text-slate-800">{order.email}</p>
                      <p className="text-sm text-slate-800">{order.phone}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">Payment & Contact Preference</h3>
                      <p className="text-sm text-slate-800">{order.paymentMethod}</p>
                      <p className="text-sm text-slate-800">Prefers: {order.contactPreference}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">Shipping Address</h3>
                      <p className="text-sm text-slate-700 whitespace-pre-line">{order.shippingAddress}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">Billing Address</h3>
                      <p className="text-sm text-slate-700 whitespace-pre-line">{order.billingAddress}</p>
                    </div>
                  </div>

                  {order.notes && (
                    <div>
                      <h3 className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">Notes</h3>
                      <p className="text-sm text-slate-700 whitespace-pre-line bg-slate-50 rounded-lg px-3 py-2">{order.notes}</p>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-2">Update Status</h3>
                  <div className="flex flex-wrap gap-2">
                    {ORDER_STATUSES.map((status) => (
                      <button
                        key={status}
                        onClick={() => updateStatus(order.id, status)}
                        className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                          order.status === status
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-slate-300 text-slate-600 hover:border-emerald-400 hover:text-emerald-600'
                        }`}
                      >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
