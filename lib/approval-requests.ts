import type { ApprovalRequestType } from './api';

export function approvalStatusParams(
  id: number,
  status: 'approved' | 'rejected',
  requestType: ApprovalRequestType,
  attendanceStatus?: string | null,
): URLSearchParams {
  return new URLSearchParams({
    id: String(id),
    status,
    // The current endpoint requires this field even for a leave decision.
    attendance: requestType === 'LEAVE' ? '' : attendanceStatus || 'full day',
  });
}
