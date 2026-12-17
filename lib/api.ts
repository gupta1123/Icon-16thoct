// API service for WebSalesV3 - All endpoints from api.md
export const API_BASE_URL = 'https://app-iconsteel-eadwdthkg5ffh7gq.centralindia-01.azurewebsites.net';

// Types based on API responses from api.md
export interface EmployeeDto {
  id: number;
  firstName: string;
  lastName: string;
  employeeId: string;
  primaryContact: number;
  secondaryContact: number;
  departmentName: string;
  email: string;
  role: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: number;
  dateOfJoining: string;
  createdAt: string;
  houseLatitude?: number;
  houseLongitude?: number;
  status?: string;
}

// Alias for backward compatibility
export type Employee = EmployeeDto;

export interface AttendanceRequestPageResponse {
  content: ApprovalRequest[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export type ApprovalRequestType = 'ATTENDANCE' | 'LEAVE';

export interface ApprovalRequest {
  id: number;
  employeeId: number;
  employeeName: string;
  requestDate: string;
  requestType?: ApprovalRequestType;
  requestedStatus: string | null;
  description?: string | null;
  logDate: string;
  actionDate: string | null;
  status: string;
}

export interface VisitBrandPurchase {
  id?: number;
  brandName?: string | null;
  primaryBrand?: string | null;
  localBrand?: string | null;
  purchasedFrom?: string | null;
  category?: string | null;
  steelQuantity?: number | string | null;
  steelQuantitySold?: number | string | null;
  cementQuantitySold?: number | string | null;
}

export interface ActivityBrandPurchase {
  id?: number;
  brandName?: string | null;
  primaryBrand?: string | null;
  localBrand?: string | null;
  purchasedFrom?: string | null;
  category?: string | null;
  steelQuantity?: number | null;
  steelQuantitySold?: number | null;
  cementQuantitySold?: number | null;
}

export interface ActivityAttachmentResponse {
  fileName: string;
  fileDownloadUri: string;
  fileType: string;
  tag: string;
  size: number;
}

export interface SurveyDealerBrandDetail {
  brandName?: string | null;
  category?: string | null;
}

export interface SurveyDealerPhotoResponse {
  fileName: string;
  fileDownloadUri: string;
  fileType: string;
  tag: string;
  size: number;
}

export interface SurveyDealerDto {
  id: number;
  dealerName?: string | null;
  ownerFirstName?: string | null;
  ownerLastName?: string | null;
  primaryContact?: number | string | null;
  secondaryContact?: number | string | null;
  email?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  landmark?: string | null;
  city?: string | null;
  district?: string | null;
  subDistrict?: string | null;
  state?: string | null;
  country?: string | null;
  pincode?: number | string | null;
  latitude?: number | null;
  longitude?: number | null;
  endLatitude?: number | null;
  endLongitude?: number | null;
  dealerType?: string | null;
  dealerSubType?: string | null;
  stock?: number | null;
  monthlySale?: number | null;
  brandsInUse?: string[];
  productCategories?: string[];
  brandDetails?: SurveyDealerBrandDetail[];
  notes?: string | null;
  employeeId?: number | null;
  employeeName?: string | null;
  imageCount?: number | null;
  photoResponse?: SurveyDealerPhotoResponse | null;
  status?: "DRAFT" | "COMPLETED" | string | null;
  completedAt?: string | null;
  completedTime?: string | null;
  createdAt?: string | null;
  createdTime?: string | null;
  updatedAt?: string | null;
  updatedTime?: string | null;
}

export interface VisitDto {
  id: number;
  storeId: number;
  storeName: string;
  storeLatitude?: number;
  storeLongitude?: number;
  intent?: number;
  storePrimaryContact?: number;
  employeeId: number;
  employeeName: string;
  visit_date: string;
  scheduledStartTime?: string;
  scheduledEndTime?: string;
  visitLatitude?: number;
  visitLongitude?: number;
  checkinLatitude?: number;
  checkinLongitude?: number;
  checkoutLatitude?: number;
  checkoutLongitude?: number;
  checkinDate?: string;
  checkoutDate?: string;
  checkinTime?: string;
  checkoutTime?: string;
  vehicleType?: string;
  purpose?: string;
  priority?: string;
  outcome?: string;
  feedback?: string;
  attachment?: unknown[];
  attachmentResponse?: unknown[];
  visitIntentId?: number;
  visitIntentValue?: number;
  city?: string;
  district?: string;
  subDistrict?: string;
  state?: string;
  country?: string;
  travelAllowance?: number;
  dearnessAllowance?: number;
  salary?: number;
  isSelfGenerated?: boolean;
  brandsInUse?: string[];
  brandPurchases?: VisitBrandPurchase[];
  constructionStage?: string;
  purchasedFrom?: string;
  steelStockAvailable?: number | null;
  steelStockRequired?: number | null;
  cementStockAvailable?: number | null;
  cementStockRequired?: number | null;
  assignedById?: number;
  assignedByName?: string;
  assignedAt?: string | null;
  assignedDate?: string | null;
  assignedTime?: string | null;
  assignmentSource?: string | null;
  status?: string | null;
  statsDto?: unknown;
  createdAt?: string;
  createdTime?: string;
  updatedAt?: string;
  updatedTime?: string;
  intentAuditLogDto?: unknown;
  stock?: number;
  monthlySale?: number;
}

export interface VisitEditPayload {
  storeId: number;
  employeeId: number;
  visit_date: string;
  scheduledStartTime?: string;
  scheduledEndTime?: string;
  purpose?: string;
  priority?: string;
  isSelfGenerated: boolean;
  assignedById: number;
}

export interface VisitGridCell {
  visitCount?: number;
  visits?: VisitDto[];
}

export type VisitGridV2Response = Record<number, Record<string, VisitGridCell | VisitDto[] | VisitDto | null>>;

export interface BulkVisitResultDetail {
  employeeId?: number;
  storeId?: number;
  visitDate?: string;
  visit_date?: string;
  date?: string;
  status?: string;
  reason?: string;
  message?: string;
  error?: string;
}

export interface BulkVisitCreateResult {
  created?: number;
  skipped?: number;
  failed?: number;
  errors?: Array<string | BulkVisitResultDetail>;
  skippedVisits?: Array<string | BulkVisitResultDetail>;
  failedVisits?: Array<string | BulkVisitResultDetail>;
  results?: BulkVisitResultDetail[];
  message?: string;
}

export interface VisitResponse {
  content: VisitDto[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: {
      empty: boolean;
      sorted: boolean;
      unsorted: boolean;
    };
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  totalPages: number;
  totalElements: number;
  last: boolean;
  size: number;
  number: number;
  sort: {
    empty: boolean;
    sorted: boolean;
    unsorted: boolean;
  };
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}

export interface IntentAuditLog {
  id: number;
  storeId: number;
  storeName: string;
  oldIntentLevel: number;
  newIntentLevel: number;
  employeeId: number;
  employeeName: string;
  changeDate: string;
  changeTime: string;
  visitId: number;
}

export interface MonthlySaleChange {
  id: number;
  storeId: number;
  storeName: string;
  oldStock?: number;
  newStock?: number;
  oldMonthlySale: number;
  newMonthlySale: number;
  visitId: number;
  visitDate: string;
  employeeId: number;
  employeeName: string;
  changeDate: string;
  changeTime: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  type: string;
  status: string;
  priority: string;
  assignedTo: string;
  dueDate: string;
  visitId: number;
}

export interface Note {
  id: number;
  content: string;
  employeeId: number;
  employeeName: string;
  storeId: number;
  storeName: string;
  visitId: number | null;
  attachment?: unknown[];
  attachmentResponse?: Array<{
    fileName: string;
    fileDownloadUri: string;
    fileType: string;
    tag: string;
    size: number;
  }>;
  createdDate: string;
  updatedDate: string;
  createdTime: string | null;
  updatedTime: string | null;
}

// Alias for backward compatibility
export type Visit = VisitDto;

export interface LiveLocationDto {
  id: number;
  empId: number;
  empName: string;
  latitude: number;
  longitude: number;
  updatedAt: string;
  updatedTime: string;
}

// Alias for backward compatibility
export type EmployeeLocation = LiveLocationDto;

export interface DashboardOverviewResponse {
  startDate: string;
  endDate: string;
  kpi: DashboardOverviewKpi;
  employees: DashboardEmployeeSummary[];
  states: DashboardStateSummary[];
  liveLocations: DashboardLiveLocationSummary[];
}

export interface DashboardOverviewKpi {
  totalVisits: number;
  activeEmployees: number;
  liveLocations: number;
}

export interface DashboardEmployeeSummary {
  employeeId: number;
  employeeName: string | null;
  role: string | null;
  city: string | null;
  state: string | null;
  homeLatitude?: number | null;
  homeLongitude?: number | null;
  totalVisits: number;
  completedVisits: number;
  ongoingVisits: number;
  assignedVisits: number;
  lastVisitAt: string | null;
  lastVisitLatitude?: number | null;
  lastVisitLongitude?: number | null;
  lastVisitStoreName?: string | null;
  liveLocationUpdatedAt?: string | null;
  liveLatitude?: number | null;
  liveLongitude?: number | null;
}

export interface DashboardStateSummary {
  stateName: string;
  activeEmployeeCount: number;
  ongoingVisitCount: number;
  completedVisitCount: number;
}

export interface DashboardLiveLocationSummary {
  employeeId: number;
  employeeName: string;
  latitude: number;
  longitude: number;
  updatedAt: string | null;
  lastVisitAt: string | null;
  lastVisitLatitude?: number | null;
  lastVisitLongitude?: number | null;
  lastVisitStoreName?: string | null;
  fallbackLatitude?: number | null;
  fallbackLongitude?: number | null;
  source?: 'LIVE' | 'VISIT' | 'HOME';
}

export interface DashboardEmployeeVisitPoint {
  visitId: number | null;
  type: 'HOME' | 'CURRENT' | 'CHECKIN' | 'CHECKOUT' | 'VISIT';
  latitude: number;
  longitude: number;
  timestamp: string | null;
  label: string | null;
  storeName?: string | null;
}

export interface AttendanceLogItem {
  id: number;
  employeeId: number;
  employeeName: string;
  attendanceStatus: string;
  visitCount: number;
  uniqueStoreCount?: number;
  travelAllowance?: number;
  dearnessAllowance?: number;
  checkinDate: string;
  checkoutDate: string;
  checkinTime: string;
  checkoutTime: string;
  fullMonthSalary?: number;
}

// Alias for backward compatibility
export type AttendanceLog = AttendanceLogItem;

export interface AttendanceStats {
  weeklyCount?: number;
  monthlyCount?: number;
  yearlyCount?: number;
  uniqueStoreCount: number;
  fullDays: number;
  halfDays: number;
  absences: number;
  travelAllowance: number;
  dearnessAllowance: number;
  salary?: number;
  expenseTotal?: number;
  statsDto: {
    visitCount: number;
    presentDays?: number;
    fullDays: number;
    halfDays: number;
    absences: number;
  };
  employeeId: number;
  employeeName: string;
}

export interface ReportCountsItem {
  weeklyCount?: number;
  monthlyCount?: number;
  yearlyCount?: number;
  uniqueStoreCount: number;
  fullDays: number;
  halfDays: number;
  absences: number;
  travelAllowance: number;
  dearnessAllowance: number;
  salary: number;
  expenseTotal: number;
  statsDto: {
    visitCount: number;
    presentDays: number;
    fullDays: number;
    halfDays: number;
    absences: number;
    expenseTotal: number;
    approvedExpense: number;
  };
  employeeId: number;
  employeeFirstName: string;
  employeeLastName: string;
}

export interface ExpenseDto {
  id: number;
  type: string;
  subType: string;
  amount: number;
  approvalPersonId: number;
  approvalPersonName: string;
  approvalStatus: string;
  description: string;
  approvalDate: string;
  submissionDate: string | null;
  rejectionReason: string | null;
  reimbursedDate: string | null;
  reimbursementAmount: number | null;
  employeeId: number;
  employeeName: string;
  expenseDate: string;
  paymentMethod: string | null;
  attachment: unknown[];
  attachmentResponse: unknown[];
}

export interface StoreDto {
  storeId: number;
  storeName: string;
  clientFirstName: string;
  clientLastName: string;
  primaryContact: number;
  stock?: number | null;
  monthlySale: number | null;
  intent: number | null;
  employeeName: string;
  clientType: string | null;
  totalVisitCount: number;
  lastVisitDate: string | null;
  email: string | null;
  city: string;
  state: string;
  country: string | null;
  // Additional fields from API response
  landmark?: string | null;
  district?: string;
  subDistrict?: string;
  managers?: unknown[];
  latitude?: number | null;
  longitude?: number | null;
  brandsInUse?: unknown[];
  employeeId?: number;
  visitThisMonth?: number;
  outcomeLastVisit?: string;
  createdAt?: string;
  updatedAt?: string;
  createdTime?: string;
  updatedTime?: string;
  secondaryContact?: number | null;
  industry?: string | null;
  companySize?: string | null;
  gstNumber?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  pincode?: number | null;
  contractorName?: string | null;
  contractorId?: number | null;
  engineerName?: string | null;
  engineerId?: number | null;
  engineerContact?: string | number | null;
  engineerCity?: string | null;
  projectType?: string | null;
  projectSizeSquareFeet?: number | null;
  dateOfBirth?: string | null;
  likes?: unknown;
}

export type StockCompatible = {
  stock?: number | string | null;
  monthlySale?: number | string | null;
  monthlySales?: number | string | null;
};

export const getStock = (data?: StockCompatible | null): number | string | null => {
  return data?.stock ?? data?.monthlySale ?? data?.monthlySales ?? null;
};

export const formatStockQuantity = (value?: number | string | null, emptyValue = ''): string => {
  if (value === null || value === undefined || value === '') return emptyValue;

  const numericValue =
    typeof value === 'number'
      ? value
      : Number(String(value).replace(/,/g, '').trim());

  if (Number.isFinite(numericValue)) {
    return `${numericValue.toLocaleString('en-IN')} tons`;
  }

  return String(value);
};

export interface StoreSummary {
  storeId: number;
  storeName: string;
  city: string;
  state: string;
  district?: string | null;
  latitude: number;
  longitude: number;
}

export interface StoreSummaryPage {
  content: StoreSummary[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: {
      empty: boolean;
      sorted: boolean;
      unsorted: boolean;
    };
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  totalPages: number;
  totalElements: number;
  last: boolean;
  size: number;
  number: number;
  sort: {
    empty: boolean;
    sorted: boolean;
    unsorted: boolean;
  };
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}

export interface StoreResponse {
  content: StoreDto[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: {
      empty: boolean;
      sorted: boolean;
      unsorted: boolean;
    };
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  totalPages: number;
  totalElements: number;
  last: boolean;
  size: number;
  number: number;
  sort: {
    empty: boolean;
    sorted: boolean;
    unsorted: boolean;
  };
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}

export interface EmployeeUserDto {
  id: number;
  firstName: string;
  lastName: string;
  employeeId: string;
  email: string;
  role: string;
  departmentName: string;
  userName: string;
  password: string;
  primaryContact: string;
  dateOfJoining: string;
  city: string;
  state: string;
  userDto: {
    username: string;
    password: string | null;
    roles: string | null;
    employeeId: number | null;
    firstName: string | null;
    lastName: string | null;
  };
}

export interface EmployeeStatsWithVisits {
  statsDto: {
    visitCount: number;
    fullDays: number;
    halfDays: number;
    absences: number;
  };
  visitDto: VisitDto[];
}

export interface TeamDataDto {
  id: number;
  office: {
    id: number;
    firstName: string;
    lastName: string;
  };
  // The server sends the lead as `officeManager` (the older `office` field is not always present).
  officeManager?: { id: number; firstName?: string; lastName?: string } | null;
  fieldOfficers: EmployeeUserDto[];
}

export type TeamAvpValue =
  | number
  | EmployeeDto
  | null
  | Array<number | EmployeeDto | null | undefined>
  | undefined;

export interface TeamResponseDto {
  id: number;
  officeManager: EmployeeDto | null;
  fieldOfficers: EmployeeDto[];
  teamType: string;
  avp?: TeamAvpValue;
}

// Team Hierarchy API Types
export interface ScopedEmployee {
  id: number;
  name: string;
  role: string;
  employeeCode: string | null;
  city: string;
  state: string;
  assignedCities: string[];
}

export interface TeamHierarchy {
  teamId: number;
  teamType: string;
  avp: ScopedEmployee | null;
  manager: ScopedEmployee | null;
  fieldOfficers: ScopedEmployee[];
  assignedCities: string[];
}

export interface TeamHierarchyResponse {
  currentEmployee: ScopedEmployee;
  scopeRole: string;
  teams: TeamHierarchy[];
}

export interface HierarchyEmployee {
  id?: number | null;
  firstName?: string | null;
  lastName?: string | null;
  name?: string | null;
  role?: string | null;
  email?: string | null;
  emailId?: string | null;
  emailAddress?: string | null;
  officialEmail?: string | null;
  primaryContact?: number | string | null;
  secondaryContact?: number | string | null;
  contactNumber?: number | string | null;
  phone?: number | string | null;
  phoneNumber?: number | string | null;
  mobile?: number | string | null;
  alternateContact?: number | string | null;
  departmentName?: string | null;
  department?: string | null;
  city?: string | null;
  state?: string | null;
  status?: string | null;
  employmentStatus?: string | null;
  dateOfJoining?: string | null;
  joiningDate?: string | null;
  assignedCity?: unknown;
  assignedCities?: unknown;
  cities?: unknown;
  fieldOfficers?: HierarchyEmployee[] | null;
}

export interface HierarchyManagerEntry {
  teamId?: number | null;
  manager?: HierarchyEmployee | null;
  avp?: HierarchyEmployee | null;
  fieldOfficers?: HierarchyEmployee[] | null;
}

export interface HierarchyAvpGroup {
  avp?: HierarchyEmployee | null;
  managers?: HierarchyManagerEntry[] | null;
}

export interface TeamHierarchyApiResponse {
  avpTeams?: HierarchyAvpGroup[] | null;
  regionalManagerTeams?: HierarchyManagerEntry[] | null;
  coordinatorTeams?: HierarchyManagerEntry[] | null;
}

type OfficeManagerDto = EmployeeDto & { assignedCity: string[] };
type FieldOfficerDto = EmployeeDto & { assignedCity?: string[] };

export type TeamHierarchyTransformedTeam = TeamResponseDto & {
  officeManager: OfficeManagerDto | null;
  fieldOfficers: FieldOfficerDto[];
  avp?: TeamAvpValue;
};

const toContactNumber = (value: unknown): number | undefined => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string") {
    const digits = value.replace(/\D/g, "");
    if (!digits) {
      return undefined;
    }
    const numeric = Number(digits);
    return Number.isFinite(numeric) ? numeric : undefined;
  }
  return undefined;
};

const toStringArray = (value: unknown): string[] => {
  if (!value) {
    return [];
  }
  if (Array.isArray(value)) {
    return value
      .map((entry) => {
        if (typeof entry === "string") {
          return entry.trim();
        }
        if (entry == null) {
          return "";
        }
        return String(entry).trim();
      })
      .filter((entry) => entry.length > 0);
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((part) => part.trim())
      .filter((part) => part.length > 0);
  }
  return [String(value)].filter((entry) => entry.length > 0);
};

const resolveNameParts = (
  employee?: HierarchyEmployee | null
): { firstName: string | null; lastName: string | null } => {
  const directFirst = employee?.firstName?.trim();
  const directLast = employee?.lastName?.trim();

  if (directFirst || directLast) {
    return {
      firstName: directFirst || null,
      lastName: directLast || null,
    };
  }

  const displayName = employee?.name?.trim();
  if (!displayName) {
    return { firstName: null, lastName: null };
  }

  const segments = displayName.split(/\s+/);
  if (segments.length === 0) {
    return { firstName: null, lastName: null };
  }
  const [first, ...rest] = segments;
  return {
    firstName: first ?? null,
    lastName: rest.length > 0 ? rest.join(" ") : null,
  };
};

const resolveEmail = (employee?: HierarchyEmployee | null): string | undefined => {
  const emailCandidate =
    employee?.email ??
    employee?.emailId ??
    employee?.emailAddress ??
    employee?.officialEmail ??
    undefined;

  if (typeof emailCandidate === "string") {
    const trimmed = emailCandidate.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }

  return undefined;
};

const resolveAssignedCities = (employee?: HierarchyEmployee | null): string[] => {
  if (!employee) return [];

  const combined: string[] = [];
  combined.push(...toStringArray(employee.assignedCity));
  combined.push(...toStringArray(employee.assignedCities));
  combined.push(...toStringArray(employee.cities));

  const seen = new Set<string>();
  return combined.filter((city) => {
    if (!city) return false;
    const normalized = city.trim();
    if (!normalized || seen.has(normalized.toLowerCase())) {
      return false;
    }
    seen.add(normalized.toLowerCase());
    return true;
  });
};

const createBaseEmployeeDto = (
  employee?: HierarchyEmployee | null
): EmployeeDto => {
  const { firstName, lastName } = resolveNameParts(employee);

  return {
    id: typeof employee?.id === "number" ? employee.id : 0,
    firstName: firstName ?? "",
    lastName: lastName ?? "",
    employeeId: "",
    primaryContact:
      toContactNumber(
        employee?.primaryContact ??
          employee?.contactNumber ??
          employee?.phone ??
          employee?.phoneNumber ??
          employee?.mobile
      ) ?? 0,
    secondaryContact:
      toContactNumber(employee?.secondaryContact ?? employee?.alternateContact) ?? 0,
    departmentName: employee?.departmentName ?? employee?.department ?? "",
    email: resolveEmail(employee) ?? "",
    role: employee?.role ?? "",
    addressLine1: "",
    addressLine2: "",
    city: employee?.city ?? "",
    state: employee?.state ?? "",
    country: "",
    pincode: 0,
    dateOfJoining: employee?.dateOfJoining ?? employee?.joiningDate ?? "",
    createdAt: "",
    houseLatitude: undefined,
    houseLongitude: undefined,
    status: employee?.status ?? employee?.employmentStatus ?? undefined,
  };
};

const createOfficeManagerDto = (
  employee?: HierarchyEmployee | null
): OfficeManagerDto | null => {
  if (!employee) return null;
  const base = createBaseEmployeeDto(employee) as OfficeManagerDto;
  base.assignedCity = resolveAssignedCities(employee);
  return base;
};

const createFieldOfficerDto = (
  employee?: HierarchyEmployee | null
): FieldOfficerDto | null => {
  if (!employee || typeof employee.id !== "number") {
    return null;
  }
  const base = createBaseEmployeeDto(employee) as FieldOfficerDto;
  base.assignedCity = resolveAssignedCities(employee);
  return base;
};

const normalizeFieldOfficers = (
  members?: HierarchyEmployee[] | null
): FieldOfficerDto[] => {
  if (!Array.isArray(members)) {
    return [];
  }
  return members
    .map((member) => createFieldOfficerDto(member))
    .filter((member): member is FieldOfficerDto => member !== null);
};

export const transformTeamHierarchyResponse = (
  payload?: TeamHierarchyApiResponse | null
): TeamHierarchyTransformedTeam[] => {
  if (!payload) {
    return [];
  }

  const teamsById = new Map<number, TeamHierarchyTransformedTeam>();

  const ensureTeam = (
    teamId: number | null | undefined,
    manager?: HierarchyEmployee | null,
    teamType?: string
  ): TeamHierarchyTransformedTeam | undefined => {
    if (!teamId || teamId <= 0) {
      return undefined;
    }

    const existing = teamsById.get(teamId);
    if (existing) {
      if (manager) {
        existing.officeManager = createOfficeManagerDto(manager);
      }
      if (teamType && teamType !== "AVP_TEAM") {
        // Don't overwrite REGIONAL_MANAGER_TEAM or COORDINATOR_TEAM with AVP_TEAM
        existing.teamType = teamType;
      }
      return existing;
    }

    if (!manager) {
      return undefined;
    }

    const officeManager = createOfficeManagerDto(manager);
    if (!officeManager) {
      return undefined;
    }

    const newTeam: TeamHierarchyTransformedTeam = {
      id: teamId,
      officeManager,
      fieldOfficers: [],
      teamType: teamType ?? "REGIONAL_MANAGER_TEAM",
      avp: undefined,
    };

    teamsById.set(teamId, newTeam);
    return newTeam;
  };

  // First, process regionalManagerTeams to create RM teams with their AVP and field officers
  const regionalTeams = Array.isArray(payload.regionalManagerTeams)
    ? payload.regionalManagerTeams
    : [];
  regionalTeams.forEach((entry) => {
    const team = ensureTeam(entry.teamId ?? null, entry.manager, "REGIONAL_MANAGER_TEAM");
    if (!team) {
      return;
    }
    team.fieldOfficers = normalizeFieldOfficers(entry.fieldOfficers);
    // Assign AVP from regionalManagerTeams entry if available
    if (entry.avp) {
      const avpEmployee = createOfficeManagerDto(entry.avp);
      if (avpEmployee) {
        team.avp = avpEmployee;
      }
    }
  });

  // Process coordinatorTeams
  const coordinatorTeams = Array.isArray(payload.coordinatorTeams)
    ? payload.coordinatorTeams
    : [];
  coordinatorTeams.forEach((entry) => {
    const team = ensureTeam(entry.teamId ?? null, entry.manager, "COORDINATOR_TEAM");
    if (!team) {
      return;
    }
    team.fieldOfficers = normalizeFieldOfficers(entry.fieldOfficers);
  });

  // Process avpTeams - ensure AVP is assigned to RM teams
  // The RMs are already created above, so we just need to ensure AVP is assigned
  const avpTeams = Array.isArray(payload.avpTeams) ? payload.avpTeams : [];
  avpTeams.forEach((group) => {
    const avpEmployee = createOfficeManagerDto(group.avp);
    const managers = Array.isArray(group.managers) ? group.managers : [];
    managers.forEach((managerEntry) => {
      // Get or create the RM team (it should already exist from regionalManagerTeams)
      const rmTeam = ensureTeam(
        managerEntry.teamId ?? null,
        managerEntry.manager,
        "REGIONAL_MANAGER_TEAM" // Keep as RM team, don't change to AVP_TEAM
      );
      if (rmTeam) {
        // Assign AVP to the RM team if not already assigned
        if (avpEmployee && !rmTeam.avp) {
          rmTeam.avp = avpEmployee;
        }
        // Update field officers if not already set
        if (
          (!rmTeam.fieldOfficers || rmTeam.fieldOfficers.length === 0) &&
          managerEntry.fieldOfficers
        ) {
          rmTeam.fieldOfficers = normalizeFieldOfficers(managerEntry.fieldOfficers);
        }
      }
    });
  });

  return Array.from(teamsById.values());
};

export interface TeamCreateRequest {
  officeManager: number;
  fieldOfficers: number[];
}

export interface CurrentUserDto {
  password: string;
  username: string;
  authorities: Array<{
    authority: string;
  }>;
  accountNonExpired: boolean;
  accountNonLocked: boolean;
  credentialsNonExpired: boolean;
  enabled: boolean;
}

export interface TimelineDay {
  date: string;
  employeeId: number;
  employeeName: string;
  activities: ActivityDto[];
  visits: VisitDto[];
  visitCount: number;
  activityCount: number;
  workSummary: string;
}

export interface SiteConversionSales {
  employeeId: number;
  employeeName: string;
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
  totalRequestedSteelMt: number;
  totalApprovedSteelMt: number;
}

export interface SiteConversion {
  id: number;
  siteName: string;
  number: string;
  dealerName: string;
  requestedSteelMt: number;
  approvedSteelMt?: number | null;
  convertedBrand: string;
  employeeId: number;
  employeeName: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  approvalReason?: string | null;
  approvedById?: number | null;
  approvedByName?: string | null;
  submittedAt?: string | null;
  submittedTime?: string | null;
  approvedAt?: string | null;
  approvedTime?: string | null;
}

export interface SiteConversionHistoryPage {
  content: SiteConversion[];
  totalElements: number;
  totalPages: number;
  number: number;
  last: boolean;
}

export interface SiteConversionHistoryFilters {
  startDate: string;
  endDate: string;
  status?: SiteConversion['status'];
  employeeId?: number;
  employeeIds?: number[];
  brand?: string;
  dealerName?: string;
  siteName?: string;
  number?: string;
  page?: number;
  size?: number;
  signal?: AbortSignal;
}

export interface ActivityProfessional {
  id: number;
  name: string;
  contact: string;
  role: string;
  connectedToStore?: boolean | null;
  storeIds?: number[];
}

export interface ActivityLinks {
  storeIds: number[];
  professionalIds: number[];
}

export interface ActivityDto {
  storeIds?: number[];
  professionalIds?: number[];
  professionals?: ActivityProfessional[];
  id: number;
  title?: string;
  description?: string;
  activityDate?: string;
  startTime?: string | null;
  endDate?: string | null;
  endTime?: string | null;
  status?: string | null;
  checkinDate?: string | null;
  checkinTime?: string | null;
  checkoutDate?: string | null;
  checkoutTime?: string | null;
  checkinLatitude?: number | null;
  checkinLongitude?: number | null;
  checkoutLatitude?: number | null;
  checkoutLongitude?: number | null;
  feedback?: string | null;
  outcome?: string | null;
  rating?: number | null;
  constructionStage?: string | null;
  purchasedFrom?: string | null;
  requirementText?: string | null;
  requirementDays?: number | null;
  stockLeftDays?: number | null;
  steelStockAvailable?: number | null;
  steelStockRequired?: number | null;
  cementStockAvailable?: number | null;
  cementStockRequired?: number | null;
  upcomingSiteCount?: number | null;
  brandPurchases?: ActivityBrandPurchase[];
  imageCount?: number | null;
  attachmentResponse?: ActivityAttachmentResponse[];
  employeeId?: number;
  employeeName?: string;
  employeeRole?: string;
  createdById?: number;
  createdByName?: string;
  createdDate?: string;
  createdTime?: string;
  updatedDate?: string;
  updatedTime?: string;
}

export interface CombinedTimelineItem {
  id: number;
  type: "VISIT" | "ACTIVITY";
  date: string | null;
  time?: string | null;
  employeeName?: string | null;
  visit?: VisitDto;
  activity?: ActivityDto;
}

export interface CombinedTimelineResponse {
  items: CombinedTimelineItem[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  totalVisits: number;
  totalActivities: number;
  availablePurposes: string[];
  availableExecutives: string[];
}

export interface CombinedTimelineParams {
  signal?: AbortSignal;
  start: string;
  end: string;
  page?: number;
  size?: number;
  sort?: "asc" | "desc";
  employeeId?: number | null;
  storeName?: string;
  purpose?: string;
  executiveName?: string;
}

export interface TimelineResponse {
  content: TimelineDay[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface StateDto {
  id: number;
  stateName: string;
}

export interface DistrictDto {
  cities?: CityDto[];
  id: number;
  districtName: string;
  stateId: number;
  stateName: string;
}

export interface SubDistrictDto {
  id: number;
  subDistrictName: string;
  districtId: number;
  districtName: string;
}

export interface CityDto {
  id: number;
  cityName: string;
  subDistrictId: number;
  subDistrictName: string;
}

export interface ResidentialCityPage {
  cities: string[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

export interface ProfessionalDto {
  id: number;
  name?: string | null;
  role?: string | null;
  contact?: string | number | null;
  city?: string | null;
  storeId?: number | null;
  storeName?: string | null;
}

type ApiRequestOptions = RequestInit & {
  suppressErrorLog?: boolean;
  allowTextResponse?: boolean;
};

// API Service Class
export class API {
  private baseUrl: string;
  private token: string | null = null;

  constructor() {
    this.baseUrl = API_BASE_URL;
    this.loadToken();
  }

  // Static methods for backward compatibility
  static async getEmployees(): Promise<EmployeeUserDto[]> {
    return apiService.getAllEmployees();
  }

  static async getReportCounts(startDate: string, endDate: string): Promise<ReportCountsItem[]> {
    return apiService.getReportCounts(startDate, endDate);
  }

  static async getAttendanceByDate(date: string): Promise<AttendanceLogItem[]> {
    return apiService.getAttendanceForRange(date, date);
  }

  static async getAttendanceForRange(startDate: string, endDate: string): Promise<AttendanceLogItem[]> {
    return apiService.getAttendanceForRange(startDate, endDate);
  }



  static async getVisitsByDateSorted(startDate: string, endDate: string, page: number = 0, size: number = 10, sort: string = 'visitDate,desc', storeName?: string): Promise<VisitResponse> {
    return apiService.getVisitsByDateSorted(startDate, endDate, page, size, sort, storeName);
  }

  static async getVisitsForTeam(teamId: number, startDate: string, endDate: string, page: number = 0, size: number = 10, sort: string = 'visitDate,desc', purpose?: string, priority?: string, storeName?: string): Promise<VisitResponse> {
    return apiService.getVisitsForTeam(teamId, startDate, endDate, page, size, sort, purpose, priority, storeName);
  }

  static async getVisitsByDateRange(startDate: string, endDate: string): Promise<VisitDto[]> {
    return apiService.getVisitsByDateRange(startDate, endDate);
  }

  static async getVisitsByStorePaged(storeId: number, page: number = 0, size: number = 10, sort: string = 'visitDate,desc'): Promise<{ content: VisitDto[]; totalPages: number; totalElements: number }> {
    return apiService.getVisitsByStorePaged(storeId, page, size, sort);
  }

  static async createVisit(visit: Partial<VisitDto>): Promise<number> {
    return apiService.createVisit(visit);
  }

  static async getTimelineByDateRange(employeeId: number | null, startDate: string, endDate: string): Promise<TimelineDay[]> {
    return apiService.getTimelineByDateRange(employeeId, startDate, endDate);
  }
  
  static async getCombinedTimeline(params: CombinedTimelineParams): Promise<CombinedTimelineResponse> {
    return apiService.getCombinedTimeline(params);
  }

  static getSiteConversionSales({ startDate, endDate, status, employeeId, signal }: {
    startDate: string;
    endDate: string;
    status: 'APPROVED' | 'REJECTED';
    employeeId?: number;
    signal?: AbortSignal;
  }) {
    const params = new URLSearchParams({ startDate, endDate, status });
    if (employeeId !== undefined) params.set('employeeId', String(employeeId));
    return apiService.makeRequest<SiteConversionSales[]>(`/site-conversions/sales?${params}`, { signal });
  }

  static getPendingSiteConversions(signal?: AbortSignal) {
    return apiService.makeRequest<SiteConversion[]>('/site-conversions/pending', { signal });
  }

  static getSiteConversionHistory({ signal, employeeIds, ...filters }: SiteConversionHistoryFilters) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') params.set(key, String(value));
    });
    employeeIds?.forEach(id => params.append('employeeIds', String(id)));
    return apiService.makeRequest<SiteConversionHistoryPage>(`/site-conversions/history?${params}`, { signal });
  }

  static async getReviewedSiteConversions(filters: Pick<SiteConversionHistoryFilters, 'startDate' | 'endDate' | 'signal'>) {
    // History also includes pending conversions by default and accepts only one status.
    // Read every page for both reviewed statuses before applying table pagination.
    const groups = await Promise.all((['APPROVED', 'REJECTED'] as const).map(async status => {
      const rows: SiteConversion[] = [];
      for (let page = 0; ; page++) {
        filters.signal?.throwIfAborted();
        const result = await API.getSiteConversionHistory({ ...filters, status, page, size: 50 });
        rows.push(...result.content.filter(row => row.status === status));
        if (result.last || page + 1 >= result.totalPages) return rows;
      }
    }));
    const unique = new Map(groups.flat().map(row => [row.id, row]));
    return [...unique.values()].sort((a, b) => {
      const reviewedAt = (row: SiteConversion) => `${row.approvedAt ?? row.submittedAt ?? ''}T${row.approvedTime ?? row.submittedTime ?? ''}`;
      return reviewedAt(b).localeCompare(reviewedAt(a)) || b.id - a.id;
    });
  }

  static approveSiteConversion(id: number, approvedSteelMt: number) {
    return apiService.makeRequest<Partial<SiteConversion> & Pick<SiteConversion, 'id' | 'status'>>(
      `/site-conversions/${id}/approve`,
      { method: 'PATCH', body: JSON.stringify({ approvedSteelMt, reason: 'Approved' }) },
    );
  }

  static rejectSiteConversion(id: number, reason: string) {
    return apiService.makeRequest<Partial<SiteConversion> & Pick<SiteConversion, 'id' | 'status'>>(
      `/site-conversions/${id}/reject`,
      { method: 'PATCH', body: JSON.stringify({ reason }) },
    );
  }

  static searchActivityProfessionals(query: string, storeId?: number) {
    const params = new URLSearchParams({ query });
    if (storeId !== undefined) params.set('storeId', String(storeId));
    return apiService.makeRequest<ActivityProfessional[]>(`/professionals/search?${params}`);
  }

  static getStoreProfessionals(storeId: number) {
    return apiService.makeRequest<ActivityProfessional[]>(`/professionals/getByStore?storeId=${storeId}`);
  }

  static linkProfessionalToStore(professionalId: number, storeId: number) {
    return apiService.makeRequest<string>(`/professionals/linkToStore?professionalId=${professionalId}&storeId=${storeId}`, {
      method: 'PUT', allowTextResponse: true,
    });
  }

  static getActivities({ start, end, employeeId, status, signal }: {
    start: string;
    end: string;
    employeeId?: number;
    status?: 'COMPLETED' | 'ONGOING';
    signal?: AbortSignal;
  }) {
    const params = new URLSearchParams({ start, end });
    if (employeeId !== undefined) params.set('employeeId', String(employeeId));
    if (status) params.set('status', status);
    return apiService.makeRequest<ActivityDto[]>(`/activity/getAll?${params}`, { signal });
  }

  static getLinkedActivities(kind: 'store' | 'professional', id: number) {
    const endpoint = kind === 'store' ? `getByStore?storeId=${id}` : `getByProfessional?professionalId=${id}`;
    return apiService.makeRequest<ActivityDto[]>(`/activity/${endpoint}`);
  }

  static async createActivity(payload: ActivityLinks & { title: string; description: string; employeeId: number }) {
    const response = await apiService.makeRequest<string | number>('/activity/create', {
      method: 'POST', body: JSON.stringify(payload), allowTextResponse: true,
    });
    const id = Number(response);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
  }

  static editActivityLinks(id: number, links: ActivityLinks) {
    return apiService.makeRequest<string>(`/activity/edit?id=${id}`, {
      method: 'PATCH', body: JSON.stringify(links), allowTextResponse: true,
    });
  }

  static deleteActivity(id: number) {
    return apiService.makeRequest<string>(`/activity/delete?id=${id}`, {
      method: 'DELETE', allowTextResponse: true,
    });
  }

  static async getActivityById(id: number): Promise<ActivityDto> {
    return apiService.getActivityById(id);
  }

  static async getAllSurveyDealers(): Promise<SurveyDealerDto[]> {
    return apiService.getAllSurveyDealers();
  }

  static async getSurveyDealerById(id: number): Promise<SurveyDealerDto> {
    return apiService.getSurveyDealerById(id);
  }

  static async getSurveyDealersByEmployee(employeeId: number): Promise<SurveyDealerDto[]> {
    return apiService.getSurveyDealersByEmployee(employeeId);
  }

  static async getDashboardOverview(startDate?: string, endDate?: string): Promise<DashboardOverviewResponse> {
    return apiService.getDashboardOverview(startDate, endDate);
  }

  static async getEmployeeVisitTrail(employeeId: number, startDate?: string, endDate?: string): Promise<DashboardEmployeeVisitPoint[]> {
    return apiService.getEmployeeVisitTrail(employeeId, startDate, endDate);
  }

  static async createNote(noteData: {
    content: string;
    employeeId: number;
    storeId: number;
    visitId: number;
  }): Promise<number> {
    return apiService.createNote(noteData);
  }

  static async getAllNotes(): Promise<Note[]> {
    return apiService.getAllNotes();
  }

  static async getStoresFiltered(params: {
    storeName?: string;
    ownerName?: string;
    city?: string;
    state?: string;
    clientType?: string;
    page?: number;
    size?: number;
    sortBy?: string;
    sortOrder?: string;
  }): Promise<StoreDto[]> {
    return apiService.getStoresFiltered(params);
  }

  static async getStoresFilteredPaginated(params: {
    storeName?: string;
    ownerName?: string;
    city?: string;
    state?: string;
    clientType?: string;
    dealerSubType?: string;
    employeeName?: string;
    primaryContact?: string;
    page?: number;
    size?: number;
    sortBy?: string;
    sortOrder?: string;
    sort?: string;
  }): Promise<StoreResponse> {
    return apiService.getStoresFilteredPaginated(params);
  }

  static async getStoresByEmployee(employeeId: number, params: {
    sortBy?: string;
    sortOrder?: string;
  }): Promise<StoreResponse> {
    return apiService.getStoresByEmployee(employeeId, params);
  }

  static async deleteStore(storeId: number): Promise<void> {
    return apiService.deleteStore(storeId);
  }

  static async exportStores(): Promise<string> {
    return apiService.exportStores();
  }

  // Employee-related static methods
  static async getAllEmployees(): Promise<EmployeeUserDto[]> {
    return apiService.getAllEmployees();
  }

  static async getEmployeeDirectory(): Promise<EmployeeDto[]> {
    return apiService.getEmployeeDirectory();
  }

  static async getAllFieldOfficers(city?: string, state?: string): Promise<EmployeeDto[]> {
    return apiService.getAllFieldOfficers(city, state);
  }

  static async getEmployeeById(id: number): Promise<EmployeeUserDto> {
    return apiService.getEmployeeById(id);
  }

  static async getTeamByEmployee(employeeId: number): Promise<TeamDataDto[]> {
    return apiService.getTeamByEmployee(employeeId);
  }

  static async getTeams(): Promise<TeamHierarchyTransformedTeam[]> {
    return apiService.getTeams();
  }

  static async getTeamHierarchyScoped(employeeId?: number): Promise<TeamHierarchyResponse> {
    return apiService.getTeamHierarchyScoped(employeeId);
  }

  static async createTeam(payload: TeamCreateRequest): Promise<number> {
    return apiService.createTeam(payload);
  }

  static async addTeamFieldOfficers(teamId: number, fieldOfficerIds: number[]): Promise<string> {
    return apiService.addTeamFieldOfficers(teamId, fieldOfficerIds);
  }

  static async removeTeamFieldOfficers(teamId: number, fieldOfficerIds: number[]): Promise<string> {
    return apiService.removeTeamFieldOfficers(teamId, fieldOfficerIds);
  }

  static async updateTeamLead(teamId: number, officeManagerId: number): Promise<string> {
    return apiService.updateTeamLead(teamId, officeManagerId);
  }

  static async updateTeamAvp(teamId: number, avpId: number | null): Promise<string> {
    return apiService.updateTeamAvp(teamId, avpId);
  }

  static async deleteTeam(teamId: number): Promise<string> {
    return apiService.deleteTeam(teamId);
  }

  static async getCities(): Promise<string[]> {
    return apiService.getCities();
  }

  /** Controlled district list (MH, GJ, MP, KA) for assigning cities; see BE-030 / FE-036. */
  static async getAssignableCities(): Promise<string[]> {
    return apiService.getAssignableCities();
  }

  static async getKeyStateDistricts(): Promise<Array<{ state: string; district: string }>> {
    return apiService.getKeyStateDistricts();
  }

  static async getAllInactiveEmployees(): Promise<EmployeeUserDto[]> {
    return apiService.getAllInactiveEmployees();
  }

  static async createEmployee(employeeData: unknown): Promise<string> {
    return apiService.createEmployee(employeeData);
  }

  static async updateEmployee(empId: number, employeeData: unknown): Promise<unknown> {
    return apiService.updateEmployee(empId, employeeData);
  }

  static async deleteEmployee(id: number): Promise<unknown> {
    return apiService.deleteEmployee(id);
  }

  static async resetPassword(username: string, password: string): Promise<unknown> {
    return apiService.resetPassword(username, password);
  }

  static async editUsername(id: number, username: string): Promise<unknown> {
    return apiService.editUsername(id, username);
  }

  static async setEmployeeActive(id: number): Promise<unknown> {
    return apiService.setEmployeeActive(id);
  }

  static async getEmployeeStatsByDateRange(employeeId: number, startDate: string, endDate: string): Promise<EmployeeStatsWithVisits> {
    return apiService.getEmployeeStatsByDateRange(employeeId, startDate, endDate);
  }

  static async getEmployeeStatsWithVisits(employeeId: number, startDate: string, endDate: string): Promise<EmployeeStatsWithVisits> {
    return apiService.getEmployeeStatsWithVisits(employeeId, startDate, endDate);
  }

  static async getEmployeeLiveLocation(employeeId: number): Promise<LiveLocationDto> {
    return apiService.getEmployeeLiveLocation(employeeId);
  }

  static async getAllEmployeeLocations(): Promise<LiveLocationDto[]> {
    return apiService.getAllEmployeeLocations();
  }

  static async createAttendanceLog(employeeId: number): Promise<unknown> {
    return apiService.createAttendanceLog(employeeId);
  }

  static async getCurrentUser(): Promise<CurrentUserDto> {
    return apiService.getCurrentUser();
  }

  static async getStoresForTeam(teamId: number, page: number = 0, size: number = 10): Promise<StoreResponse> {
    return apiService.getStoresForTeam(teamId, page, size);
  }

  static async getStoreSummary(params: {
    storeName?: string;
    district?: string;
    page?: number;
    size?: number;
  } = {}): Promise<StoreSummaryPage> {
    return apiService.getStoreSummary(params);
  }

  // Location static methods
  static async getAllStates(): Promise<StateDto[]> {
    return apiService.getAllStates();
  }

  static getResidentialStates(signal?: AbortSignal): Promise<StateDto[]> {
    return apiService.makeRequest<StateDto[]>('/location/states', { signal });
  }

  static async getDistrictsByStateId(stateId: number): Promise<DistrictDto[]> {
    return apiService.getDistrictsByStateId(stateId);
  }

  static async getDistrictsByStateName(stateName: string): Promise<DistrictDto[]> {
    return apiService.getDistrictsByStateName(stateName);
  }

  static async getSubDistrictsByDistrictId(districtId: number): Promise<SubDistrictDto[]> {
    return apiService.getSubDistrictsByDistrictId(districtId);
  }

  static async getCitiesBySubDistrictId(subDistrictId: number): Promise<CityDto[]> {
    return apiService.getCitiesBySubDistrictId(subDistrictId);
  }

  static async getAllCities(): Promise<CityDto[]> {
    return apiService.getAllCities();
  }

  static async getResidentialCitiesByState(stateId: number, signal?: AbortSignal): Promise<string[]> {
    const districts = await apiService.makeRequest<DistrictDto[]>(
      `/location/districts?stateId=${stateId}`,
      { signal },
    );
    const names = new Map<string, string>();
    const addName = (value?: string) => {
      const name = value?.trim();
      if (name && !names.has(name.toLowerCase())) names.set(name.toLowerCase(), name);
    };
    for (const district of districts) {
      signal?.throwIfAborted();
      if (district.stateId !== stateId) continue;
      // Main residential place names such as Mumbai and Pune exist only as
      // district names in this master, so include them within the same state.
      addName(district.districtName);
      // The district response already embeds city master records. Traverse the
      // remaining hierarchy only when the backend omits this embedded list.
      let cities = district.cities;
      if (!Array.isArray(cities)) {
        cities = [];
        const subDistricts = await apiService.makeRequest<SubDistrictDto[]>(
          `/location/subDistricts?districtId=${district.id}`, { signal },
        );
        for (const subDistrict of subDistricts) {
          signal?.throwIfAborted();
          if (subDistrict.districtId !== district.id) continue;
          const localCities = await apiService.makeRequest<CityDto[]>(
            `/location/cities?subDistrictId=${subDistrict.id}`, { signal },
          );
          cities.push(...localCities.filter(city => city.subDistrictId === subDistrict.id));
        }
      }
      for (const city of cities) {
        addName(city.cityName);
      }
    }
    return [...names.values()].sort((a, b) => a.localeCompare(b));
  }

  static async getResidentialCitiesPage(page: number = 0, size: number = 100): Promise<ResidentialCityPage> {
    return apiService.getResidentialCitiesPage(page, size);
  }

  static async getAllProfessionals(): Promise<ProfessionalDto[]> {
    return apiService.getAllProfessionals();
  }

  private loadToken(): void {
    if (typeof window !== 'undefined') {
      // Client-side: get from localStorage
      this.token = localStorage.getItem('authToken');
    } else {
      // Server-side: cannot use async cookies() in constructor
      // Token will be loaded from Authorization header instead
      this.token = null;
    }
  }

  private getHeaders(): HeadersInit {
    // Always refresh token before building headers to avoid stale auth
    this.loadToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  private async makeRequest<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const {
      suppressErrorLog = false,
      allowTextResponse = false,
      ...requestOptions
    } = options;
    const config: RequestInit = {
      ...requestOptions,
      headers: {
        ...this.getHeaders(),
        ...requestOptions.headers,
      },
    };

    console.log('🌐 Making API request:', {
      url,
      method: config.method || 'GET',
      hasToken: !!this.token
    });

    try {
      const response = await fetch(url, config);
      const contentType = response.headers.get('content-type') || '';

      if (!response.ok) {
        // Try to extract error details from body (JSON or text)
        let bodySnippet = '';
        try {
          if (contentType.includes('application/json')) {
            const errJson = await response.json();
            bodySnippet = typeof errJson === 'string' ? errJson : JSON.stringify(errJson);
          } else {
            bodySnippet = await response.text();
          }
        } catch {
          // ignore body parsing errors
        }
        const preview = bodySnippet ? ` Body: ${bodySnippet.slice(0, 200)}` : '';
        throw new Error(`API request failed: ${response.status} ${response.statusText}.${preview}`);
      }

      // No content
      if (response.status === 204) {
        return undefined as unknown as T;
      }

      // Ensure we only parse JSON when it is JSON
      if (!contentType || !contentType.toLowerCase().includes('application/json')) {
        const text = await response.text();

        if (allowTextResponse) {
          return text as unknown as T;
        }
        
        // For certain endpoints that might return HTML or other formats when no data exists,
        // return empty array instead of throwing error
        const visitEndpoints = [
          '/monthly-sale/getByVisit',
          '/intent-audit/getByVisit', 
          '/task/getByVisit',
          '/notes/getByVisit'
        ];
        
        if (visitEndpoints.some(visitEndpoint => endpoint.includes(visitEndpoint)) && response.ok) {
          console.warn(`Non-JSON response from ${endpoint}, returning empty array. Response: ${text.slice(0, 200)}`);
          return [] as unknown as T;
        }
        
        const preview = text.slice(0, 200);
        throw new Error(
          `Expected JSON but received '${contentType || 'unknown'}' from ${url}. Body starts with: ${preview}`
        );
      }

      return await response.json();
    } catch (error) {
      const log = suppressErrorLog ? console.warn : console.error;
      log(`🚨 API request failed for ${endpoint}:`, error);
      log('🌐 Request details:', {
        url,
        method: config.method || 'GET',
        hasToken: !!this.token
      });
      
      // If it's a network error, provide more helpful error message
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        log('🌐 Network Error Details:', {
          url,
          baseUrl: this.baseUrl,
          error: error.message,
          possibleCauses: [
            'CORS policy blocking the request',
            'API server is down or unreachable',
            'Network connectivity issues',
            'Invalid URL or endpoint',
            'Authentication token expired or invalid'
          ]
        });
        throw new Error(`Network error: Unable to connect to API server at ${this.baseUrl}. Please check your internet connection and try again.`);
      }
      
      throw error;
    }
  }

  // Employee APIs



  async updateEmployeeLiveLocation(id: number, latitude: number, longitude: number): Promise<string> {
    return this.makeRequest<string>(`/employee/updateLiveLocation?id=${id}&latitude=${latitude}&longitude=${longitude}`, {
      method: 'PUT',
    });
  }

  // Visit APIs
  async getAllVisits(): Promise<VisitDto[]> {
    return this.makeRequest<VisitDto[]>('/visit/getAll');
  }

  async getVisitsByEmployee(employeeId: number): Promise<VisitDto[]> {
    return this.makeRequest<VisitDto[]>(`/visit/getByEmployee?employeeId=${employeeId}`);
  }

  async getVisitsByDateRange(startDate: string, endDate: string): Promise<VisitDto[]> {
    return this.makeRequest<VisitDto[]>(`/visit/getByDateRange?start=${startDate}&end=${endDate}`);
  }

  async getVisitsByEmployeeAndDateRange(employeeId: number, startDate: string, endDate: string): Promise<VisitDto[]> {
    return this.makeRequest<VisitDto[]>(`/visit/getByEmployeeAndDateRange?employeeId=${employeeId}&start=${startDate}&end=${endDate}`);
  }

  async getEmployeeStatsByDateRange(employeeId: number, startDate: string, endDate: string): Promise<EmployeeStatsWithVisits> {
    return this.makeRequest<EmployeeStatsWithVisits>(`/visit/getByDateRangeAndEmployeeStats?id=${employeeId}&start=${startDate}&end=${endDate}`);
  }

  async getEmployeeStatsWithVisits(employeeId: number, startDate: string, endDate: string): Promise<EmployeeStatsWithVisits> {
    return this.getEmployeeStatsByDateRange(employeeId, startDate, endDate);
  }

  async getVisitsByDateSorted(startDate: string, endDate: string, page: number = 0, size: number = 10, sort: string = 'visitDate,desc', storeName?: string): Promise<VisitResponse> {
    const params = new URLSearchParams({ startDate, endDate, page: String(page), size: String(size), sort });
    // Visits with the same date need a stable order across API pages.
    if (sort.split(',')[0] !== 'id') {
      params.append('sort', 'id,desc');
    }
    if (storeName?.trim()) {
      params.set('storeName', storeName.trim());
    }
    const url = `/visit/getByDateSorted?${params}`;
    console.log('API URL:', `${this.baseUrl}${url}`);
    return this.makeRequest<VisitResponse>(url);
  }

  async getVisitsForTeam(teamId: number, startDate: string, endDate: string, page: number = 0, size: number = 10, sort: string = 'visitDate,desc', purpose?: string, priority?: string, storeName?: string): Promise<VisitResponse> {
    let url = `/visit/getForTeam?teamId=${teamId}&startDate=${startDate}&endDate=${endDate}&page=${page}&size=${size}&sort=${sort}`;
    
    if (purpose && purpose.trim() !== '') {
      url += `&purpose=${encodeURIComponent(purpose.trim())}`;
    }
    
    if (priority && priority.trim() !== '') {
      url += `&priority=${encodeURIComponent(priority.trim())}`;
    }
    
    if (storeName && storeName.trim() !== '') {
      url += `&storeName=${encodeURIComponent(storeName.trim())}`;
    }
    
    console.log('Team API URL:', `${this.baseUrl}${url}`);
    return this.makeRequest<VisitResponse>(url);
  }

  async getTimelineByDateRange(employeeId: number | null, startDate: string, endDate: string): Promise<TimelineDay[]> {
    let url = `/timeline/getByDateRange?start=${startDate}&end=${endDate}`;
    if (employeeId) {
      url += `&employeeId=${employeeId}`;
    }
    console.log('Timeline API URL:', `${this.baseUrl}${url}`);
    return this.makeRequest<TimelineDay[]>(url);
  }
  
  async getCombinedTimeline(params: CombinedTimelineParams): Promise<CombinedTimelineResponse> {
    const {
      start,
      end,
      page = 0,
      size = 20,
      sort = 'desc',
      employeeId,
      storeName,
      purpose,
      executiveName,
    } = params;
    
    let url = `/timeline/combined?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}&page=${page}&size=${size}&sort=${encodeURIComponent(sort)}`;
    
    if (employeeId !== undefined && employeeId !== null) {
      url += `&employeeId=${employeeId}`;
    }
    if (storeName && storeName.trim() !== '') {
      url += `&storeName=${encodeURIComponent(storeName.trim())}`;
    }
    if (purpose && purpose.trim() !== '') {
      url += `&purpose=${encodeURIComponent(purpose.trim())}`;
    }
    if (executiveName && executiveName.trim() !== '') {
      url += `&executiveName=${encodeURIComponent(executiveName.trim())}`;
    }
    
    console.log('Combined Timeline URL:', `${this.baseUrl}${url}`);
    return this.makeRequest<CombinedTimelineResponse>(url, { signal: params.signal });
  }

  async getActivityById(id: number): Promise<ActivityDto> {
    return this.makeRequest<ActivityDto>(`/activity/getById?id=${id}`);
  }

  async getAllSurveyDealers(): Promise<SurveyDealerDto[]> {
    return this.makeRequest<SurveyDealerDto[]>('/surveyDealer/getAll');
  }

  async getSurveyDealerById(id: number): Promise<SurveyDealerDto> {
    return this.makeRequest<SurveyDealerDto>(`/surveyDealer/getById?id=${id}`);
  }

  async getSurveyDealersByEmployee(employeeId: number): Promise<SurveyDealerDto[]> {
    return this.makeRequest<SurveyDealerDto[]>(`/surveyDealer/getByEmployee?employeeId=${employeeId}`);
  }

  // Visit detail APIs
  async getVisitById(id: number): Promise<VisitDto> {
    return this.makeRequest<VisitDto>(`/visit/getById?id=${id}`);
  }

  async editVisit(id: number, payload: VisitEditPayload): Promise<unknown> {
    return this.makeRequest<unknown>(`/visit/edit?id=${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
      allowTextResponse: true,
    });
  }

  async deleteVisit(id: number): Promise<void> {
    return this.makeRequest<void>(`/visit/delete?id=${id}`, {
      method: 'DELETE',
      allowTextResponse: true,
    });
  }

  async getIntentAuditByVisit(id: number): Promise<IntentAuditLog[]> {
    return this.makeRequest<IntentAuditLog[]>(`/intent-audit/getByVisit?id=${id}`);
  }

  async getMonthlySaleByVisit(visitId: number): Promise<MonthlySaleChange[]> {
    return this.makeRequest<MonthlySaleChange[]>(`/monthly-sale/getByVisit?visitId=${visitId}`);
  }

  async getTasksByVisit(type: string, visitId: number): Promise<Task[]> {
    return this.makeRequest<Task[]>(`/task/getByVisit?type=${type}&visitId=${visitId}`);
  }

  async getVisitsByStore(id: number): Promise<VisitDto[]> {
    return this.makeRequest<VisitDto[]>(`/visit/getByStore?id=${id}`);
  }

  async getVisitsByStorePaged(storeId: number, page: number = 0, size: number = 10, sort: string = 'visitDate,desc'): Promise<{ content: VisitDto[]; totalPages: number; totalElements: number }> {
    if (!Number.isSafeInteger(storeId) || storeId <= 0) throw new Error('A valid customer ID is required.');
    // Icon exposes getByStore (api.md), not German's getByStorePaged endpoint.
    // Use its authenticated response directly; do not probe a forbidden endpoint
    // or catch authorization failures and silently retry a different API.
    const visits = await this.getVisitsByStore(storeId);
    if (!Array.isArray(visits)) throw new Error('Invalid customer visits response.');
    const safePage = Number.isFinite(page) ? Math.max(0, Math.floor(page)) : 0;
    const safeSize = Number.isFinite(size) && size > 0 ? Math.max(1, Math.floor(size)) : 10;
    const [field, order] = sort.split(',');
    const key = (field === 'visitDate' ? 'visit_date' : field) as keyof VisitDto;
    const direction = order === 'asc' ? 1 : -1;
    const sorted = [...visits].sort((a, b) => {
      const left = a[key];
      const right = b[key];
      if (left == null && right != null) return 1;
      if (right == null && left != null) return -1;
      const difference = typeof left === 'number' && typeof right === 'number'
        ? left - right
        : String(left ?? '').localeCompare(String(right ?? ''));
      return direction * (difference || a.id - b.id);
    });
    const totalElements = sorted.length;
    return {
      content: sorted.slice(safePage * safeSize, (safePage + 1) * safeSize),
      totalPages: Math.max(1, Math.ceil(totalElements / safeSize)),
      totalElements,
    };
  }

  // Notes by store
  async getNotesByStore(storeId: number): Promise<Note[]> {
    return this.makeRequest<Note[]>(`/notes/getByStore?id=${storeId}`);
  }

  async getNotesByVisit(id: number): Promise<Note[]> {
    return this.makeRequest<Note[]>(`/notes/getByVisit?id=${id}`);
  }

  async createNote(noteData: {
    content: string;
    employeeId: number;
    storeId: number;
    visitId: number;
  }): Promise<number> {
    return this.makeRequest<number>('/notes/create', {
      method: 'POST',
      body: JSON.stringify(noteData),
    });
  }

  async getAllNotes(): Promise<Note[]> {
    return this.makeRequest<Note[]>('/notes/getAll');
  }

  async updateNote(id: number, noteData: {
    content: string;
    employeeId: number;
    storeId: number;
  }): Promise<void> {
    return this.makeRequest<void>(`/notes/edit?id=${id}`, {
      method: 'PUT',
      body: JSON.stringify(noteData),
    });
  }

  async deleteNote(id: number): Promise<void> {
    return this.makeRequest<void>(`/notes/delete?id=${id}`, {
      method: 'DELETE',
    });
  }

  // Attendance APIs
  async getAttendanceForRange(startDate: string, endDate: string): Promise<AttendanceLogItem[]> {
    return this.makeRequest<AttendanceLogItem[]>(`/attendance-log/getForRange1?start=${startDate}&end=${endDate}`);
  }

  async getAttendanceStatsForRange(startDate: string, endDate: string): Promise<AttendanceStats[]> {
    return this.makeRequest<AttendanceStats[]>(`/attendance-log/getForRange?start=${startDate}&end=${endDate}`);
  }

  async getAttendanceForEmployeeAndRange(employeeId: number, startDate: string, endDate: string): Promise<AttendanceStats[]> {
    return this.makeRequest<AttendanceStats[]>(`/attendance-log/getForEmployeeAndRange?employeeId=${employeeId}&start=${startDate}&end=${endDate}`);
  }

  // Report APIs
  async getReportCounts(startDate: string, endDate: string): Promise<ReportCountsItem[]> {
    return this.makeRequest<ReportCountsItem[]>(`/report/getCounts?startDate=${startDate}&endDate=${endDate}`);
  }

  // Expense APIs
  async getExpensesByDateRange(startDate: string, endDate: string): Promise<ExpenseDto[]> {
    return this.makeRequest<ExpenseDto[]>(`/expense/getByDateRange?start=${startDate}&end=${endDate}`);
  }

  // Store APIs
  async getStoresFiltered(params: {
    storeName?: string;
    ownerName?: string;
    city?: string;
    state?: string;
    clientType?: string;
    page?: number;
    size?: number;
    sortBy?: string;
    sortOrder?: string;
  }): Promise<StoreDto[]> {
    const queryParams = new URLSearchParams();
    
    if (params.storeName) queryParams.append('storeName', params.storeName);
    if (params.ownerName) queryParams.append('ownerName', params.ownerName);
    if (params.city && params.city !== 'all') queryParams.append('city', params.city);
    if (params.state && params.state !== 'all') queryParams.append('state', params.state);
    if (params.clientType && params.clientType !== 'all') queryParams.append('clientType', params.clientType);
    if (params.page !== undefined) queryParams.append('page', params.page.toString());
    if (params.size !== undefined) queryParams.append('size', params.size.toString());
    
    // Always sort alphabetically by store name by default
    const sortBy = params.sortBy || 'storeName';
    const sortOrder = params.sortOrder || 'asc';
    queryParams.append('sortBy', sortBy);
    queryParams.append('sortOrder', sortOrder);

    const queryString = queryParams.toString().replace(/\+/g, '%20');
    const response = await this.makeRequest<StoreResponse>(`/store/filteredValues?${queryString}`);
    return response.content;
  }

  async getStoresFilteredPaginated(params: {
    storeName?: string;
    ownerName?: string;
    city?: string;
    state?: string;
    clientType?: string;
    dealerSubType?: string;
    employeeName?: string;
    primaryContact?: string;
    page?: number;
    size?: number;
    sortBy?: string;
    sortOrder?: string;
    sort?: string;
  }): Promise<StoreResponse> {
    const queryParams = new URLSearchParams();
    
    if (params.storeName) queryParams.append('storeName', params.storeName);
    if (params.ownerName) queryParams.append('ownerName', params.ownerName);
    if (params.city) queryParams.append('city', params.city);
    if (params.state) queryParams.append('state', params.state);
    if (params.clientType) queryParams.append('clientType', params.clientType);
    if (params.dealerSubType) queryParams.append('dealerSubType', params.dealerSubType);
    if (params.employeeName) queryParams.append('employeeName', params.employeeName);
    if (params.primaryContact) {
      const cleanedPhone = params.primaryContact.replace(/\D/g, '');
      if (cleanedPhone) queryParams.append('primaryContact', cleanedPhone);
    }
    if (params.page !== undefined) queryParams.append('page', params.page.toString());
    if (params.size !== undefined) queryParams.append('size', params.size.toString());
    
    // Handle sorting - use sortBy/sortOrder for calculated fields (visitCount, lastVisitDate)
    // and regular sort parameter for database fields
    const sortBy = params.sortBy || 'storeName';
    const sortOrder = params.sortOrder || 'asc';
    
    // For calculated fields (visitCount, lastVisitDate), use sortBy/sortOrder params
    if (sortBy === 'visitCount' || sortBy === 'lastVisitDate') {
      queryParams.append('sortBy', sortBy);
      queryParams.append('sortOrder', sortOrder);
    } else {
      // For database fields, use Spring's sort parameter
      queryParams.append('sort', `${sortBy},${sortOrder}`);
    }

    const queryString = queryParams.toString().replace(/\+/g, '%20');
    return this.makeRequest<StoreResponse>(`/store/filteredValues?${queryString}`);
  }

  // Get a single store by ID
  async getStoreById(id: number): Promise<StoreDto> {
    return this.makeRequest<StoreDto>(`/store/getById?id=${id}`);
  }

  // Update store by ID
  async updateStore(id: number, payload: Partial<StoreDto>): Promise<unknown> {
    return this.makeRequest<unknown>(`/store/edit?id=${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }

  async getStoresByEmployee(employeeId: number, params: {
    sortBy?: string;
    sortOrder?: string;
  }): Promise<StoreResponse> {
    const queryParams = new URLSearchParams();
    queryParams.append('id', employeeId.toString());
    
    // Always sort alphabetically by store name by default
    const sortBy = params.sortBy || 'storeName';
    const sortOrder = params.sortOrder || 'asc';
    queryParams.append('sort', `${sortBy},${sortOrder}`);

    return this.makeRequest<StoreResponse>(`/store/getByEmployeeWithSort?${queryParams.toString()}`);
  }

  async deleteStore(storeId: number): Promise<void> {
    return this.makeRequest<void>(`/store/deleteById?id=${storeId}`, {
      method: 'DELETE',
    });
  }

  async exportStores(): Promise<string> {
    const response = await fetch(`${this.baseUrl}/store/export`, {
      headers: this.getHeaders(),
    });
    
    if (!response.ok) {
      throw new Error(`Export failed: ${response.status} ${response.statusText}`);
    }
    
    return response.text();
  }

  async getDashboardOverview(startDate?: string, endDate?: string): Promise<DashboardOverviewResponse> {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    const query = params.toString();
    const endpoint = query ? `/dashboard/overview?${query}` : '/dashboard/overview';
    return this.makeRequest<DashboardOverviewResponse>(endpoint);
  }

  async getEmployeeVisitTrail(employeeId: number, startDate?: string, endDate?: string): Promise<DashboardEmployeeVisitPoint[]> {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    const query = params.toString();
    const endpoint = query
      ? `/dashboard/employees/${employeeId}/visit-trail?${query}`
      : `/dashboard/employees/${employeeId}/visit-trail`;
    return this.makeRequest<DashboardEmployeeVisitPoint[]>(endpoint);
  }

  // Dashboard specific APIs
  async getDashboardData(startDate: string, endDate: string) {
    const [employees, visits, reportCounts] = await Promise.all([
      this.getAllEmployees(),
      this.getVisitsByDateRange(startDate, endDate),
      this.getReportCounts(startDate, endDate)
    ]);

    return {
      employees,
      visits,
      reportCounts
    };
  }

  async getEmployeeDashboardData(employeeId: number, startDate: string, endDate: string) {
    const [employee, visits, attendanceStats] = await Promise.all([
      this.getEmployeeById(employeeId),
      this.getVisitsByEmployeeAndDateRange(employeeId, startDate, endDate),
      this.getAttendanceForEmployeeAndRange(employeeId, startDate, endDate)
    ]);

    return {
      employee,
      visits,
      attendanceStats
    };
  }

  async getAllEmployeeLocations(): Promise<LiveLocationDto[]> {
    // Use the bulk API endpoint instead of individual calls
    return this.makeRequest<LiveLocationDto[]>('/employee/getAllLiveLocations');
  }

  async getEmployeeLiveLocation(employeeId: number): Promise<LiveLocationDto> {
    return this.makeRequest<LiveLocationDto>(`/employee/getLiveLocation?id=${employeeId}`);
  }

  // Tasks by store and date range (complaints/requirements)
  async getTasksByStoreAndDate(params: { storeId: number; start: string; end: string }): Promise<unknown[]> {
    const { storeId, start, end } = params;
    return this.makeRequest<unknown[]>(`/task/getByStoreAndDate?storeId=${storeId}&start=${start}&end=${end}`);
  }

  // Sites by store
  async getSitesByStore(storeId: number): Promise<unknown[]> {
    return this.makeRequest<unknown[]>(`/site/getByStore?id=${storeId}`);
  }

  // Utility methods
  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  formatDateRange(startDate: Date, endDate: Date): { start: string; end: string } {
    return {
      start: this.formatDate(startDate),
      end: this.formatDate(endDate)
    };
  }

  // Employee-related methods
  async getAllEmployees(): Promise<EmployeeUserDto[]> {
    return this.makeRequest<EmployeeUserDto[]>('/employee/getAll');
  }

  async getEmployeeDirectory(): Promise<EmployeeDto[]> {
    return this.makeRequest<EmployeeDto[]>('/employee/getAll');
  }

  async getEmployeeById(id: number): Promise<EmployeeUserDto> {
    return this.makeRequest<EmployeeUserDto>(`/employee/get?id=${id}`);
  }

  async getTeamByEmployee(employeeId: number): Promise<TeamDataDto[]> {
    return this.makeRequest<TeamDataDto[]>(`/employee/team/getByEmployee?id=${employeeId}`);
  }

  async getTeams(): Promise<TeamHierarchyTransformedTeam[]> {
    const payload = await this.makeRequest<TeamHierarchyApiResponse>('/employee/team/hierarchy');
    return transformTeamHierarchyResponse(payload);
  }

  async createTeam(payload: TeamCreateRequest): Promise<number> {
    return this.makeRequest<number>('/employee/team/create', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async addTeamFieldOfficers(teamId: number, fieldOfficerIds: number[]): Promise<string> {
    return this.makeRequest<string>(`/employee/team/addFieldOfficer?id=${teamId}`, {
      method: 'PUT',
      body: JSON.stringify({ fieldOfficers: fieldOfficerIds }),
      allowTextResponse: true,
    });
  }

  async removeTeamFieldOfficers(teamId: number, fieldOfficerIds: number[]): Promise<string> {
    return this.makeRequest<string>(`/employee/team/deleteFieldOfficer?id=${teamId}`, {
      method: 'DELETE',
      body: JSON.stringify({ fieldOfficers: fieldOfficerIds }),
      allowTextResponse: true,
    });
  }

  async updateTeamLead(teamId: number, officeManagerId: number): Promise<string> {
    return this.makeRequest<string>(`/employee/team/editOfficeManager?id=${teamId}`, {
      method: 'PUT',
      body: JSON.stringify({ officeManager: officeManagerId }),
      allowTextResponse: true,
    });
  }

  async updateTeamAvp(teamId: number, avpId: number | null): Promise<string> {
    return this.makeRequest<string>(`/employee/team/editAvp?id=${teamId}`, {
      method: 'PUT',
      body: JSON.stringify({ avp: avpId }),
      allowTextResponse: true,
    });
  }

  async deleteTeam(teamId: number): Promise<string> {
    return this.makeRequest<string>(`/employee/team/delete?id=${teamId}`, {
      method: 'DELETE',
      allowTextResponse: true,
    });
  }

  async getCities(): Promise<string[]> {
    return this.makeRequest<string[]>('/employee/getCities');
  }

  async getKeyStateDistricts(): Promise<Array<{ state: string; district: string }>> {
    // WORKAROUND(BE-030): no light district-name endpoint; this payload embeds every village (~13 MB), so cache state/district pairs for the session.
    const cacheKey = 'keyStateDistricts.v1';
    try {
      const cached = typeof window !== 'undefined' ? window.sessionStorage.getItem(cacheKey) : null;
      if (cached) return JSON.parse(cached) as Array<{ state: string; district: string }>;
    } catch { /* storage unavailable */ }
    const districts = await this.makeRequest<Array<{ districtName?: string; stateName?: string }>>('/location/districts/keyStates');
    const seen = new Set<string>();
    const pairs = (districts || [])
      .map(d => ({ state: (d.stateName || '').trim(), district: (d.districtName || '').trim() }))
      .filter(d => d.state && d.district && !seen.has(`${d.state}|${d.district}`.toLowerCase()) && seen.add(`${d.state}|${d.district}`.toLowerCase()))
      .sort((x, y) => x.state.localeCompare(y.state) || x.district.localeCompare(y.district));
    try { if (typeof window !== 'undefined') window.sessionStorage.setItem(cacheKey, JSON.stringify(pairs)); } catch { /* ignore */ }
    return pairs;
  }

  async getAssignableCities(): Promise<string[]> {
    const pairs = await this.getKeyStateDistricts();
    return [...new Set(pairs.map(p => p.district))].sort((a, b) => a.localeCompare(b));
  }

  async getAllInactiveEmployees(): Promise<EmployeeUserDto[]> {
    return this.makeRequest<EmployeeUserDto[]>('/employee/getAllInactive');
  }

  async createEmployee(employeeData: unknown): Promise<string> {
    return this.makeRequest<string>('/employee-user/create', {
      method: 'POST',
      body: JSON.stringify(employeeData),
      allowTextResponse: true,
    });
  }

  async updateEmployee(empId: number, employeeData: unknown): Promise<unknown> {
    return this.makeRequest<unknown>(`/employee/edit?empId=${empId}`, {
      method: 'PUT',
      body: JSON.stringify(employeeData),
      allowTextResponse: true, // backend answers 'Employee updated!' as text/plain
    });
  }

  async deleteEmployee(id: number): Promise<unknown> {
    return this.makeRequest<unknown>(`/employee/delete?id=${id}`, {
      method: 'PUT',
    });
  }

  async resetPassword(username: string, password: string): Promise<unknown> {
    return this.makeRequest<unknown>('/user/manage/update', {
      method: 'PUT',
      body: JSON.stringify({ username, password }),
    });
  }

  async editUsername(id: number, username: string): Promise<unknown> {
    return this.makeRequest<unknown>(`/employee/editUsername?id=${id}&username=${username}`, {
      method: 'PUT',
    });
  }

  async setEmployeeActive(id: number): Promise<unknown> {
    return this.makeRequest<unknown>(`/employee/setActive?id=${id}`, {
      method: 'PUT',
    });
  }

  async createAttendanceLog(employeeId: number): Promise<unknown> {
    return this.makeRequest<unknown>(`/attendance-log/createAttendanceLog?employeeId=${employeeId}`, {
      method: 'POST',
    });
  }

  async getCurrentUser(): Promise<CurrentUserDto> {
    return this.makeRequest<CurrentUserDto>('/user/manage/current-user');
  }

  async getStoresForTeam(teamId: number, page: number = 0, size: number = 10): Promise<StoreResponse> {
    return this.makeRequest<StoreResponse>(`/store/getForTeam?teamId=${teamId}&page=${page}&size=${size}`);
  }

  async getStoreSummary(params: {
    storeName?: string;
    district?: string;
    page?: number;
    size?: number;
  } = {}): Promise<StoreSummaryPage> {
    const searchParams = new URLSearchParams();

    const storeName = params.storeName?.trim();
    if (storeName) {
      searchParams.set('storeName', storeName);
    }
    const district = params.district?.trim();
    if (district) {
      searchParams.set('district', district);
    }
    if (typeof params.page === 'number' && Number.isFinite(params.page)) {
      const pageValue = Math.max(0, Math.floor(params.page));
      searchParams.set('page', pageValue.toString());
      // Some environments appear to expect `pae`. Include both to be safe.
      searchParams.set('pae', pageValue.toString());
    }
    if (typeof params.size === 'number' && Number.isFinite(params.size)) {
      searchParams.set('size', Math.max(1, Math.floor(params.size)).toString());
    }

    const query = searchParams.toString();
    const endpoint = query ? `/store/summary?${query}` : '/store/summary';
    return this.makeRequest<StoreSummaryPage>(endpoint);
  }

  // Location APIs
  async getAllStates(): Promise<StateDto[]> {
    const allowedStatesConfig = [
      { canonical: 'MAHARASHTRA', aliases: ['MAHARASHTRA'] },
      { canonical: 'MADHYA PRADESH', aliases: ['MADHYA PRADESH', 'MP'] },
      { canonical: 'GUJARAT', aliases: ['GUJARAT'] },
      { canonical: 'KARNATAKA', aliases: ['KARNATAKA'] },
    ] as const;

    const aliasToCanonical = new Map<string, string>();
    const sortOrder: Record<string, number> = {};

    allowedStatesConfig.forEach((config, index) => {
      sortOrder[config.canonical] = index;
      config.aliases.forEach((alias) => {
        aliasToCanonical.set(alias, config.canonical);
      });
    });

    const states = await this.makeRequest<StateDto[]>('/location/states');

    const filteredStateMap = new Map<string, StateDto>();
    states.forEach((state) => {
      const normalizedName = state.stateName?.trim().toUpperCase().replace(/\s+/g, ' ');
      if (!normalizedName) return;

      const canonical = aliasToCanonical.get(normalizedName);
      if (!canonical) return;

      if (!filteredStateMap.has(canonical)) {
        filteredStateMap.set(canonical, state);
      }
    });

    return Array.from(filteredStateMap.entries())
      .sort((a, b) => (sortOrder[a[0]] ?? Number.MAX_SAFE_INTEGER) - (sortOrder[b[0]] ?? Number.MAX_SAFE_INTEGER))
      .map(([, state]) => state);
  }

  async getDistrictsByStateId(stateId: number): Promise<DistrictDto[]> {
    return this.makeRequest<DistrictDto[]>(`/location/districts?stateId=${stateId}`);
  }

  async getDistrictsByStateName(stateName: string): Promise<DistrictDto[]> {
    return this.makeRequest<DistrictDto[]>(`/location/districts?stateName=${encodeURIComponent(stateName)}`);
  }

  async getSubDistrictsByDistrictId(districtId: number): Promise<SubDistrictDto[]> {
    return this.makeRequest<SubDistrictDto[]>(`/location/subDistricts?districtId=${districtId}`);
  }

  async getCitiesBySubDistrictId(subDistrictId: number): Promise<CityDto[]> {
    return this.makeRequest<CityDto[]>(`/location/cities?subDistrictId=${subDistrictId}`);
  }

  async getAllCities(): Promise<CityDto[]> {
    return this.makeRequest<CityDto[]>('/location/allCities');
  }

  async getResidentialCitiesPage(page: number = 0, size: number = 100): Promise<ResidentialCityPage> {
    const safePage = Number.isFinite(page) ? Math.max(0, Math.floor(page)) : 0;
    const safeSize = Number.isFinite(size) ? Math.min(100, Math.max(1, Math.floor(size))) : 100;
    const response = await this.makeRequest<unknown>(`/location/allCities/v2?page=${safePage}&size=${safeSize}`);
    const isRecord = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
    const root = isRecord(response) && isRecord(response.data) ? response.data : response;
    const record = isRecord(root) ? root : {};
    const rawItems = Array.isArray(root)
      ? root
      : Array.isArray(record.content)
        ? record.content
        : Array.isArray(record.cities)
          ? record.cities
          : Array.isArray(record.items)
            ? record.items
            : [];
    const cityName = (item: unknown): string => {
      if (typeof item === 'string') return item.trim();
      if (!isRecord(item)) return '';
      for (const key of ['cityName', 'name', 'city']) {
        const value = item[key];
        if (typeof value === 'string' && value.trim()) return value.trim();
      }
      return '';
    };
    const seen = new Set<string>();
    const cities = rawItems.map(cityName).filter(name => {
      const key = name.toLowerCase();
      if (!name || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    const pageable = isRecord(record.pageable) ? record.pageable : {};
    const numberValue = record.number ?? record.pageNumber ?? pageable.pageNumber;
    const sizeValue = record.size ?? pageable.pageSize;
    const totalElementsValue = record.totalElements ?? record.total;
    const totalPagesValue = record.totalPages;
    const resolvedPage = typeof numberValue === 'number' && Number.isFinite(numberValue) ? Math.max(0, Math.floor(numberValue)) : safePage;
    const resolvedSize = typeof sizeValue === 'number' && Number.isFinite(sizeValue) ? Math.max(1, Math.floor(sizeValue)) : safeSize;
    const totalElements = typeof totalElementsValue === 'number' && Number.isFinite(totalElementsValue) ? Math.max(0, Math.floor(totalElementsValue)) : cities.length;
    const totalPages = typeof totalPagesValue === 'number' && Number.isFinite(totalPagesValue)
      ? Math.max(1, Math.floor(totalPagesValue))
      : Math.max(1, cities.length < resolvedSize ? resolvedPage + 1 : resolvedPage + 2);
    return {
      cities,
      page: resolvedPage,
      size: resolvedSize,
      totalElements,
      totalPages,
      first: typeof record.first === 'boolean' ? record.first : resolvedPage === 0,
      last: typeof record.last === 'boolean' ? record.last : resolvedPage + 1 >= totalPages,
    };
  }

  async getAllProfessionals(): Promise<ProfessionalDto[]> {
    const response = await this.makeRequest<ProfessionalDto[] | { content?: ProfessionalDto[] }>('/professionals/getAll');
    if (Array.isArray(response)) return response;
    return Array.isArray(response.content) ? response.content : [];
  }

  // Bulk Visit Assignment APIs
  async getTeamFieldOfficers(): Promise<EmployeeDto[]> {
    return this.makeRequest<EmployeeDto[]>('/employee/getTeamFieldOfficers');
  }

  async getTeamHierarchyScoped(employeeId?: number): Promise<TeamHierarchyResponse> {
    const params = new URLSearchParams();
    if (employeeId !== undefined && employeeId !== null) {
      params.append('employeeId', String(employeeId));
    }
    const query = params.toString();
    return this.makeRequest<TeamHierarchyResponse>(
      `/employee/team/hierarchy/scoped${query ? `?${query}` : ''}`
    );
  }

  async getAllFieldOfficers(city?: string, state?: string): Promise<EmployeeDto[]> {
    const params = new URLSearchParams();
    if (city) params.append('city', city);
    if (state) params.append('state', state);
    const queryString = params.toString();
    return this.makeRequest<EmployeeDto[]>(`/employee/getAllFieldOfficers${queryString ? `?${queryString}` : ''}`);
  }

  async bulkGetForGrid(employeeIds: number[], startDate: string, endDate: string): Promise<Record<number, Record<string, VisitDto | null>>> {
    const params = new URLSearchParams();
    employeeIds.forEach(id => params.append('employeeIds', id.toString()));
    params.append('startDate', startDate);
    params.append('endDate', endDate);
    return this.makeRequest<Record<number, Record<string, VisitDto | null>>>(`/visit/bulkGetForGrid?${params.toString()}`);
  }

  async bulkGetForGridV2(employeeIds: number[], startDate: string, endDate: string): Promise<VisitGridV2Response> {
    const params = new URLSearchParams();
    params.append('employeeIds', employeeIds.join(','));
    params.append('startDate', startDate);
    params.append('endDate', endDate);
    try {
      return await this.makeRequest<VisitGridV2Response>(`/visit/bulkGetForGridV2?${params.toString()}`, {
        suppressErrorLog: true,
      });
    } catch (error) {
      console.warn('bulkGetForGridV2 unavailable, falling back to legacy bulkGetForGrid.', error);
      const legacyResponse = await this.bulkGetForGrid(employeeIds, startDate, endDate);
      return legacyResponse as unknown as VisitGridV2Response;
    }
  }

  async getDealersForEmployee(
    employeeId: number,
    options?: { search?: string; page?: number; size?: number }
  ): Promise<StoreDto[]> {
    const params = new URLSearchParams();
    params.append('employeeId', String(employeeId));

    if (options?.search?.trim()) params.append('search', options.search.trim());
    if (options?.page !== undefined) params.append('page', String(options.page));
    if (options?.size !== undefined) params.append('size', String(options.size));

    const response = await this.makeRequest<StoreDto[] | { content?: StoreDto[] }>(
      `/store/getDealersForEmployee?${params.toString()}`
    );

    if (Array.isArray(response)) return response;
    return Array.isArray(response.content) ? response.content : [];
  }

  async bulkCreateVisits(visits: VisitDto[]): Promise<BulkVisitCreateResult> {
    return this.makeRequest<BulkVisitCreateResult>('/visit/bulkCreate', {
      method: 'POST',
      body: JSON.stringify(visits),
    });
  }

  async createVisit(visit: Partial<VisitDto>): Promise<number> {
    const response = await this.bulkCreateVisits([visit as VisitDto]);
    if (response.created === 1) {
      // Return a placeholder ID since the bulk API doesn't return individual IDs
      return 1;
    }
    const firstError = response.errors?.[0];
    const message =
      typeof firstError === 'string'
        ? firstError
        : firstError?.message || firstError?.reason || firstError?.error || 'Failed to create visit';
    throw new Error(message);
  }

  // Attendance Request APIs
  async getAttendanceRequestsPaginated(
    page: number = 0, 
    size: number = 10, 
    sortBy: string = 'requestDate', 
    sortDir: string = 'desc'
  ): Promise<AttendanceRequestPageResponse> {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    params.append('size', size.toString());
    params.append('sortBy', sortBy);
    params.append('sortDir', sortDir);
    return this.makeRequest<AttendanceRequestPageResponse>(`/request/getAllPaginated?${params.toString()}`);
  }

  async getAttendanceRequestsByStatusPaginated(
    status: string,
    page: number = 0, 
    size: number = 10, 
    sortBy: string = 'requestDate', 
    sortDir: string = 'desc'
  ): Promise<AttendanceRequestPageResponse> {
    const params = new URLSearchParams();
    params.append('status', status);
    params.append('page', page.toString());
    params.append('size', size.toString());
    params.append('sortBy', sortBy);
    params.append('sortDir', sortDir);
    return this.makeRequest<AttendanceRequestPageResponse>(`/request/getByStatusPaginated?${params.toString()}`);
  }

  async getAttendanceRequestsByFiltersPaginated(
    filters: {
      requestType?: ApprovalRequestType;
      status?: string;
      startDate?: string;
      endDate?: string;
      logDateFrom?: string;
      employeeName?: string;
    },
    page: number = 0, 
    size: number = 10, 
    sortBy: string = 'requestDate', 
    sortDir: string = 'desc'
  ): Promise<AttendanceRequestPageResponse> {
    const params = new URLSearchParams();
    if (filters.requestType) params.append('requestType', filters.requestType);
    if (filters.status) params.append('status', filters.status);
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);
    if (filters.logDateFrom) params.append('logDateFrom', filters.logDateFrom);
    if (filters.employeeName) params.append('employeeName', filters.employeeName);
    params.append('page', page.toString());
    params.append('size', size.toString());
    params.append('sortBy', sortBy);
    params.append('sortDir', sortDir);
    return this.makeRequest<AttendanceRequestPageResponse>(`/request/getByFiltersPaginated?${params.toString()}`);
  }

}


export const apiService = new API();
