export interface PurchaseOrderLineItem {
  id: string;
  line_number: number;
  material_code: string;
  description: string;
  quantity: number;
  unit_price: number;
  unit: string;
  per: number;
  shipment_date?: string;
  required_in_house_date?: string;
  net_value?: number;
  line_status?: string;
}

export interface PurchaseOrderHistory {
  action: string;
  actor_id: string;
  actor_role: string;
  line_item_id?: string;
  previous_status?: string;
  new_status?: string;
  notes?: string;
  timestamp: string;
}

export interface POSupplierDetails {
  supplier_no?: string;
  email?: string;
  address?: string;
}

export interface POBuyerDetails {
  buyer?: string;
  telephone?: string;
  email?: string;
}

export interface POShipmentDetails {
  incoterms?: string;
  address?: string;
}

export interface POBillingDetails {
  terms_of_payment?: string;
  currency?: string;
  send_invoice_to?: string;
  bill_to_address?: string;
}

export interface PODetails {
  supplier_details?: POSupplierDetails;
  buyer_details?: POBuyerDetails;
  shipment_details?: POShipmentDetails;
  billing_details?: POBillingDetails;
}

export interface PurchaseOrder {
  id: string;
  po_number: string;
  status: string;
  supplier_id: string;
  supplier_name: string;
  procurement_specialist_id: string;
  delivery_date: string;
  total_value: number;
  currency: string;
  line_items: PurchaseOrderLineItem[];
  status_history?: PurchaseOrderHistory[];
  source_system?: string;
  created_date?: string;
  payment_terms?: string;
  incoterm?: string;
  incoterm_named_place?: string;
  supplier_email?: string;
  supplier_address?: string;
  mrp_exceptions?: string;
  last_modified_by?: string;
  last_modified_date?: string;
  buyer_name?: string;
  buyer_email?: string;
  po_details?: PODetails;
}

export interface PurchaseOrderFilters {
  page?: number;
  page_size?: number;
  status?: string;
  search?: string;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
  tab_mode?: PurchaseOrderTabMode;
  include_line_items_only?: boolean;
}

export interface PaginatedResponse<T> {
  page: number;
  page_size: number;
  total: number;
  data: T[];
}

export type PurchaseOrderTabMode =
  'ready_to_review' | 'mrp_exception' | 'exceptions_alerts' | 'action_required';

export interface PurchaseOrderLineRow extends PurchaseOrderLineItem {
  po_id: string;
  po_number: string;
  supplier_name: string;
  status: string;
  currency: string;
  line_id?: string;
}

export interface PurchaseOrderActionRequest {
  action: string;
  line_item_id: string;
  notes?: string;
  move_in_date?: string;
  move_out_date?: string;
  splits?: Array<{ quantity: number; delivery_date: string }>;
  proposed_quantity?: number;
  proposed_unit_price?: number;
  proposed_delivery_date?: string;
  concession_reason?: string;
  concession_description?: string;
}

export interface PurchaseOrderUploadPayload {
  poId: string;
  lineItemId: string;
  file: File;
  comments?: string;
  documentTagTo?: string;
}
