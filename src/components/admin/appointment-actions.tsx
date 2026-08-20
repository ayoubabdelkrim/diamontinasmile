"use client";

import { useState, useTransition } from "react";
import {
  confirmAppointment,
  deleteAppointment,
  rejectAppointment,
  type StatusActionResult,
} from "@/app/(admin)/admin/dashboard/actions";
import type { AppointmentStatus } from "@/lib/admin-appointments";

type FailureReason =
  | "slot-taken"
  | "not-pending"
  | "not-found"
  | "unauthorized"
  | "error";

const messages: Record<FailureReason, string> = {
  "slot-taken": "Ce créneau est déjà confirmé pour un autre rendez-vous.",
  "not-pending": "Ce rendez-vous n’est plus en attente.",
  "not-found": "Ce rendez-vous n’existe plus.",
  unauthorized: "Votre session a expiré. Veuillez vous reconnecter.",
  error: "L’action a échoué. Veuillez réessayer.",
};

interface AppointmentActionsProps {
  id: string | number;
  status: AppointmentStatus;
}

/**
 * Confirm / reject / delete controls.
 *
 * Confirm and reject are offered only while the appointment is pending; delete
 * is always available. Every control is disabled for the duration of a request
 * so an action cannot be fired twice, and deletion requires a second click
 * before anything is removed.
 */
export function AppointmentActions({ id, status }: AppointmentActionsProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  function run(
    action: (id: string | number) => Promise<{ ok: boolean; reason?: string }>,
  ) {
    setError(null);
    startTransition(async () => {
      const result = await action(id);
      if (!result.ok && result.reason) {
        setError(messages[result.reason as FailureReason] ?? messages.error);
      }
    });
  }

  function runStatus(
    action: (id: string | number) => Promise<StatusActionResult>,
  ) {
    run(action);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        {status === "pending" ? (
          <>
            <button
              type="button"
              disabled={isPending}
              onClick={() => runStatus(confirmAppointment)}
              className="btn btn-on-dark btn-sm min-h-11 disabled:opacity-50"
            >
              Confirmer
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => runStatus(rejectAppointment)}
              className="btn btn-secondary btn-sm min-h-11 border-on-dark-muted/50 text-on-dark hover:bg-ivory-100 hover:text-charcoal-900 disabled:opacity-50"
            >
              Refuser
            </button>
          </>
        ) : null}

        {/* Two-step delete: the first click only arms the confirmation. */}
        {confirmingDelete ? (
          <span className="inline-flex flex-wrap items-center gap-2">
            <span className="text-xs tracking-normal text-blush-300">
              Supprimer définitivement ?
            </span>
            <button
              type="button"
              disabled={isPending}
              onClick={() => {
                setConfirmingDelete(false);
                run(deleteAppointment);
              }}
              className="btn btn-sm min-h-11 border border-blush-500 bg-blush-500 text-charcoal-900 hover:bg-blush-400 disabled:opacity-50"
            >
              Oui, supprimer
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => setConfirmingDelete(false)}
              className="btn btn-secondary btn-sm min-h-11 border-on-dark-muted/50 text-on-dark hover:bg-ivory-100 hover:text-charcoal-900 disabled:opacity-50"
            >
              Annuler
            </button>
          </span>
        ) : (
          <button
            type="button"
            disabled={isPending}
            onClick={() => {
              setError(null);
              setConfirmingDelete(true);
            }}
            className="btn btn-secondary btn-sm min-h-11 border-blush-500/50 text-blush-300 hover:bg-blush-500 hover:text-charcoal-900 disabled:opacity-50"
          >
            Supprimer
          </button>
        )}
      </div>

      {error ? (
        <p role="alert" className="max-w-[32ch] text-xs tracking-normal text-blush-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
