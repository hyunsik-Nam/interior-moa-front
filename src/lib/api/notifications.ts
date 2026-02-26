/* Interior Moa — Notification API */

import { apiGet, apiPatch } from "@/lib/api";
import type { ApiResponse, Notification } from "@/types";

/** 알림 목록 */
export async function getNotifications() {
  return apiGet<ApiResponse<Notification[]>>("/notifications");
}

/** 읽지 않은 알림 수 */
export async function getUnreadCount() {
  return apiGet<ApiResponse<number>>("/notifications/unread-count");
}

/** 알림 읽음 처리 */
export async function markAsRead(id: string) {
  return apiPatch<ApiResponse<Notification>>(`/notifications/${id}/read`, {});
}
