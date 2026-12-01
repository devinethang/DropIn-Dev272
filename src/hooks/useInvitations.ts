import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  acceptInvitation,
  declineInvitation,
  fetchReceivedInvitations,
  sendInvitation,
} from "@/api/invitations";

export const receivedInvitesKey = ["invitations", "received"] as const;

export function useReceivedInvites() {
  return useQuery({
    queryKey: receivedInvitesKey,
    queryFn: fetchReceivedInvitations,
  });
}

export function useSendInvite() {
  return useMutation({ mutationFn: sendInvitation });
}

export function useAcceptInvite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: acceptInvitation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: receivedInvitesKey });
      // Refresh games so the game shows up in My Games › Joined.
      queryClient.invalidateQueries({ queryKey: ["games"] });
    },
  });
}

export function useDeclineInvite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: declineInvitation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: receivedInvitesKey });
    },
  });
}
