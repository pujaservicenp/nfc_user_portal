'use client';

import React from 'react';
import { X, AlertTriangle, Loader2 } from 'lucide-react';

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, isDeleting, title = "Delete Item", message = "Are you sure you want to delete this item? This action cannot be undone." }) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(15,23,42,0.6)", backdropFilter: "blur(8px)" }}
        >
            <div
                className="w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
                style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-base)" }}
            >
                <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-red-500/10 text-red-500">
                                <AlertTriangle className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold t-primary">{title}</h2>
                        </div>
                        <button
                            onClick={onClose}
                            disabled={isDeleting}
                            className="p-1.5 rounded-xl transition-colors hover:bg-gray-500/10 t-muted"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <p className="t-secondary text-sm mb-6 pl-1">{message}</p>

                    <div className="flex items-center justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isDeleting}
                            className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-50"
                            style={{ backgroundColor: "var(--bg-elevated)", color: "var(--text-primary)" }}
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={onConfirm}
                            disabled={isDeleting}
                            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:bg-red-600 disabled:opacity-50 flex items-center gap-2"
                            style={{ backgroundColor: "rgb(239, 68, 68)" }}
                        >
                            {isDeleting ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Deleting...
                                </>
                            ) : (
                                'Delete'
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
