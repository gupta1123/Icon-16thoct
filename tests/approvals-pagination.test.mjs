import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { API } from '../lib/api.ts';
import { getUpcomingLeaveStartDate } from '../lib/approval-dates.ts';
import { approvalStatusParams } from '../lib/approval-requests.ts';

test('approval filters use the requested paginated endpoint and parameters', async t => {
  t.mock.method(console, 'log', () => {});
  const request = t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify({
    content: [], page: 2, size: 25, totalElements: 0, totalPages: 1, first: false, last: true, empty: true,
  }), { status: 200, headers: { 'Content-Type': 'application/json' } }));

  await new API().getAttendanceRequestsByFiltersPaginated({
    status: 'pending', startDate: '2026-07-01', endDate: '2026-08-10', employeeName: 'Asha Rao',
  }, 2, 25, 'requestDate', 'desc');

  assert.equal(request.mock.callCount(), 1);
  const url = new URL(request.mock.calls[0].arguments[0]);
  assert.equal(url.pathname, '/request/getByFiltersPaginated');
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    status: 'pending', startDate: '2026-07-01', endDate: '2026-08-10', employeeName: 'Asha Rao',
    page: '2', size: '25', sortBy: 'requestDate', sortDir: 'desc',
  });
});

test('approvals page wires server pagination, date range validation and stale-response protection', () => {
  const page = readFileSync(new URL('../app/dashboard/approvals/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /getAttendanceRequestsByFiltersPaginated/);
  assert.match(page, /formattedStartDate/);
  assert.match(page, /formattedEndDate/);
  assert.match(page, /requestSequence/);
  assert.match(page, /DateRangeError/);
  assert.match(page, /Page \{currentPage \+ 1\} of \{totalPages\}/);
});

test('upcoming leave starts tomorrow at the India date boundary', () => {
  assert.equal(getUpcomingLeaveStartDate(new Date('2026-12-17T18:29:59Z')), '2026-12-18');
  assert.equal(getUpcomingLeaveStartDate(new Date('2026-12-17T18:30:00Z')), '2026-12-19');
  assert.equal(getUpcomingLeaveStartDate(new Date('2026-12-31T12:00:00Z')), '2027-01-01');
});

test('upcoming leave uses the log date filter and attendance uses its own request type', async t => {
  t.mock.method(console, 'log', () => {});
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response(
    JSON.stringify({ content: [], totalPages: 0, totalElements: 0 }),
    { headers: { 'Content-Type': 'application/json' } },
  ));
  const api = new API();
  const leave = { requestType: 'LEAVE', logDateFrom: '2026-12-18' };
  await api.getAttendanceRequestsByFiltersPaginated(leave, 0, 20);
  await api.getAttendanceRequestsByFiltersPaginated({ ...leave, status: 'pending' }, 1, 20);
  await api.getAttendanceRequestsByFiltersPaginated({ requestType: 'ATTENDANCE' }, 0, 20);
  const [upcoming, pending, attendance] = fetch.mock.calls.map(call => new URL(call.arguments[0]).searchParams);
  assert.equal(upcoming.get('requestType'), 'LEAVE');
  assert.equal(upcoming.get('logDateFrom'), '2026-12-18');
  assert.equal(upcoming.has('startDate'), false);
  assert.equal(upcoming.has('status'), false);
  assert.equal(pending.get('logDateFrom'), '2026-12-18');
  assert.equal(pending.get('status'), 'pending');
  assert.equal(pending.get('page'), '1');
  assert.equal(attendance.get('requestType'), 'ATTENDANCE');
  assert.equal(attendance.has('logDateFrom'), false);
});

test('leave decisions send only id and status even for half-day leave', () => {
  for (const status of ['approved', 'rejected']) {
    const params = approvalStatusParams(83, status, 'LEAVE', 'half day');
    assert.equal(params.toString(), `id=83&status=${status}`);
    assert.equal(approvalStatusParams(83, status, 'LEAVE').has('attendance'), false);
  }
  assert.equal(approvalStatusParams(84, 'approved', 'ATTENDANCE', 'half day').get('attendance'), 'half day');
  assert.equal(approvalStatusParams(84, 'approved', 'ATTENDANCE', null).get('attendance'), 'full day');
});
