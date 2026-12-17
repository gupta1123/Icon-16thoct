import type { ApprovalRequestType } from './api';

export function approvalStatusParams(
  id: number,
  status: 'approved' | 'rejected',
  requestType: ApprovalRequestType,
  attendanceStatus?: string | null,
): URLSearchParams {
  const params = new URLSearchParams({ id: String(id), status });
  if (requestType === 'ATTENDANCE') {
    params.set('attendance', attendanceStatus || 'full day');
  }
  return params;
}
