import { clearTokens, getRefreshToken, setTokens } from "@/src/lib/auth-storage";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export type UserRole = "admin" | "customer";

export interface AuthUser {
  id: string;
  email: string;
  is_active: boolean;
  role: UserRole;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export class ApiError extends Error {
  code: string;
  status: number;

  constructor(status: number, detail: string, code = "error") {
    super(detail);
    this.status = status;
    this.code = code;
  }
}

async function parseError(res: Response): Promise<ApiError> {
  try {
    const data = await res.json();
    return new ApiError(
      res.status,
      data.detail || "Request failed",
      data.code || "error"
    );
  } catch {
    return new ApiError(res.status, "Request failed");
  }
}

export async function apiLogin(
  email: string,
  password: string
): Promise<TokenResponse> {
  const body = new URLSearchParams();
  body.set("username", email);
  body.set("password", password);

  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiRegister(
  email: string,
  password: string
): Promise<AuthUser> {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiRefresh(refreshToken: string): Promise<TokenResponse> {
  const res = await fetch(`${API_BASE}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiMe(accessToken: string): Promise<AuthUser> {
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export interface Property {
  id: string;
  title: string;
  price: number;
  price_display?: string | null;
  estimated_monthly?: number | null;
  address: string;
  city: string;
  state: string;
  location_tag: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  sqft_display?: string | null;
  image: string;
  match_score?: number | null;
  featured: boolean;
  property_type: string;
  description: string;
  floor_plan_available: boolean;
  lat?: number | null;
  lng?: number | null;
  agent_id?: string | null;
  created_at: string;
  updated_at?: string | null;
  property_images?: { id: string; url: string; is_primary: boolean }[];
  property_amenities?: { id: string; name: string }[];
  nearby_landmarks?: {
    id: string;
    name: string;
    distance: string;
    category: string;
  }[];
}

export interface PropertyCreateInput {
  title: string;
  price: number;
  address: string;
  city: string;
  state: string;
  location_tag: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  image: string;
  property_type: string;
  description: string;
  featured?: boolean;
  floor_plan_available?: boolean;
  estimated_monthly?: number;
  lat?: number;
  lng?: number;
}

export interface PaginatedProperties {
  items: Property[];
  total: number;
  skip: number;
  limit: number;
}

function authHeaders(token?: string | null): HeadersInit {
  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function authFetch(
  url: string,
  init: RequestInit = {},
  token?: string | null
): Promise<Response> {
  const res = await fetch(url, {
    ...init,
    headers: { ...authHeaders(token), ...(init.headers || {}) },
  });

  if (res.status !== 401 || !token) return res;

  const refreshToken = getRefreshToken();
  if (!refreshToken) return res;

  try {
    const next = await apiRefresh(refreshToken);
    setTokens(next.access_token, next.refresh_token);
    return fetch(url, {
      ...init,
      headers: {
        ...authHeaders(next.access_token),
        ...(init.headers || {}),
      },
    });
  } catch {
    clearTokens();
    return res;
  }
}

export async function apiListProperties(
  params: {
    skip?: number;
    limit?: number;
    q?: string;
    price_min?: number;
    price_max?: number;
    bedrooms?: number;
    bathrooms?: number;
    property_type?: string;
    location?: string;
    sort_by?: "newest" | "price-asc" | "price-desc";
  } = {},
  token?: string | null
): Promise<PaginatedProperties> {
  const qs = new URLSearchParams();
  qs.set("skip", String(params.skip ?? 0));
  qs.set("limit", String(params.limit ?? 20));
  if (params.q) qs.set("q", params.q);
  if (params.price_min != null) qs.set("price_min", String(params.price_min));
  if (params.price_max != null) qs.set("price_max", String(params.price_max));
  if (params.bedrooms != null) qs.set("bedrooms", String(params.bedrooms));
  if (params.bathrooms != null) qs.set("bathrooms", String(params.bathrooms));
  if (params.property_type) qs.set("property_type", params.property_type);
  if (params.location) qs.set("location", params.location);
  if (params.sort_by) qs.set("sort_by", params.sort_by);

  const res = await authFetch(`${API_BASE}/properties?${qs.toString()}`, {}, token);
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiGetProperty(
  id: string,
  token?: string | null
): Promise<Property> {
  const res = await authFetch(`${API_BASE}/properties/${id}`, {}, token);
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiCreateProperty(
  data: PropertyCreateInput,
  token: string
): Promise<Property> {
  const res = await authFetch(
    `${API_BASE}/properties`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    token
  );
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiUpdateProperty(
  id: string,
  data: Partial<PropertyCreateInput>,
  token: string
): Promise<Property> {
  const res = await authFetch(
    `${API_BASE}/properties/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
    token
  );
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiDeleteProperty(
  id: string,
  token: string
): Promise<Property> {
  const res = await authFetch(
    `${API_BASE}/properties/${id}`,
    { method: "DELETE" },
    token
  );
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiListFavorites(token: string): Promise<Property[]> {
  const res = await authFetch(`${API_BASE}/favorites`, {}, token);
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiAddFavorite(
  propertyId: string,
  token: string
): Promise<void> {
  const res = await authFetch(
    `${API_BASE}/favorites`,
    {
      method: "POST",
      body: JSON.stringify({ property_id: propertyId }),
    },
    token
  );
  if (!res.ok) throw await parseError(res);
}

export async function apiRemoveFavorite(
  propertyId: string,
  token: string
): Promise<void> {
  const res = await authFetch(
    `${API_BASE}/favorites/${propertyId}`,
    { method: "DELETE" },
    token
  );
  if (!res.ok) throw await parseError(res);
}

export async function apiCreateLead(
  data: {
    name: string;
    email: string;
    phone?: string;
    message?: string;
    property_id?: string;
  },
  token?: string | null
): Promise<void> {
  const res = await authFetch(
    `${API_BASE}/leads`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    token
  );
  if (!res.ok) throw await parseError(res);
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  message?: string | null;
  status: string;
  property_id?: string | null;
  user_id?: string | null;
  created_at: string;
}

export async function apiListLeads(token: string): Promise<Lead[]> {
  const res = await authFetch(`${API_BASE}/leads`, {}, token);
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiGetLead(id: string, token: string): Promise<Lead> {
  const res = await authFetch(`${API_BASE}/leads/${id}`, {}, token);
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiUpdateLead(
  id: string,
  data: Partial<Pick<Lead, "status" | "name" | "email" | "phone" | "message">>,
  token: string
): Promise<Lead> {
  const res = await authFetch(
    `${API_BASE}/leads/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
    token
  );
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export interface AISearchResult {
  success: boolean;
  extractedIntent?: string | null;
  filters: Record<string, unknown>;
  matchedProperties: { id: string; matchScore: number; reason: string }[];
  properties: Property[];
  fallback: boolean;
  message?: string | null;
}

export async function apiAISearch(
  query: string,
  token: string
): Promise<AISearchResult> {
  const res = await authFetch(
    `${API_BASE}/ai/search`,
    {
      method: "POST",
      body: JSON.stringify({ query }),
    },
    token
  );
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiAIChat(
  message: string,
  token: string,
  history?: { role: string; content: string }[]
): Promise<{ success: boolean; reply: string; fallback: boolean }> {
  const res = await authFetch(
    `${API_BASE}/ai/chat`,
    {
      method: "POST",
      body: JSON.stringify({ message, history }),
    },
    token
  );
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export interface AppNotification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  priority?: string | null;
  target_tab?: string | null;
  property_id?: string | null;
  created_at: string;
}

export async function apiListNotifications(
  token: string
): Promise<AppNotification[]> {
  const res = await authFetch(`${API_BASE}/notifications`, {}, token);
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiMarkNotificationRead(
  id: string,
  token: string
): Promise<AppNotification> {
  const res = await authFetch(
    `${API_BASE}/notifications/${id}/read`,
    { method: "POST" },
    token
  );
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiMarkAllNotificationsRead(token: string): Promise<void> {
  const res = await authFetch(
    `${API_BASE}/notifications/read-all`,
    { method: "POST" },
    token
  );
  if (!res.ok) throw await parseError(res);
}

export interface AdminUser {
  id: string;
  email: string;
  role: "admin" | "customer";
  is_active: boolean;
  created_at: string;
}

export async function apiListUsers(token: string): Promise<AdminUser[]> {
  const res = await authFetch(`${API_BASE}/users`, {}, token);
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiUpdateUser(
  id: string,
  data: Partial<Pick<AdminUser, "role" | "is_active" | "email">>,
  token: string
): Promise<AdminUser> {
  const res = await authFetch(
    `${API_BASE}/users/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
    token
  );
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export interface CmsPage {
  id: string;
  slug: string;
  title: string;
  body: string;
  published: boolean;
  created_at: string;
  updated_at?: string | null;
}

export async function apiListCmsPages(token: string): Promise<CmsPage[]> {
  const res = await authFetch(`${API_BASE}/cms/pages`, {}, token);
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiCreateCmsPage(
  data: Omit<CmsPage, "id" | "created_at" | "updated_at">,
  token: string
): Promise<CmsPage> {
  const res = await authFetch(
    `${API_BASE}/cms/pages`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    token
  );
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiUpdateCmsPage(
  id: string,
  data: Partial<Omit<CmsPage, "id" | "created_at" | "updated_at">>,
  token: string
): Promise<CmsPage> {
  const res = await authFetch(
    `${API_BASE}/cms/pages/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
    token
  );
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiDeleteCmsPage(id: string, token: string): Promise<void> {
  const res = await authFetch(
    `${API_BASE}/cms/pages/${id}`,
    { method: "DELETE" },
    token
  );
  if (!res.ok) throw await parseError(res);
}

export async function apiGetPublicPage(slug: string): Promise<CmsPage> {
  const res = await fetch(`${API_BASE}/pages/${slug}`);
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export interface AdminStats {
  status: string;
  database: string;
  version: string;
  users: number;
  properties: number;
  leads: number;
  unread_notifications: number;
  timestamp: string;
}

export async function apiAdminStats(token: string): Promise<AdminStats> {
  const res = await authFetch(`${API_BASE}/admin/stats`, {}, token);
  if (!res.ok) throw await parseError(res);
  return res.json();
}

export async function apiHealth(): Promise<{
  status: string;
  version: string;
  database: string;
  timestamp: string;
}> {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) throw await parseError(res);
  return res.json();
}
