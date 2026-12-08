import { supabase } from '../lib/supabase';

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.');
  }
}

function throwOnError({ data, error }) {
  if (error) throw error;
  return data;
}

export async function getAppProfile(authUser) {
  requireSupabase();
  const profile = throwOnError(await supabase
    .from('users')
    .select('id, auth_user_id, name, email, role, phone, company_name')
    .eq('auth_user_id', authUser.id)
    .single());

  return {
    ...profile,
    appUserId: profile.id,
    id: authUser.id,
    company: profile.company_name || '',
    title: profile.role === 'admin'
      ? 'System Administrator'
      : profile.role === 'operator'
        ? 'Logistics Operator'
        : 'Customer'
  };
}

function mapAuditLog(row) {
  const valuesToText = (value) => {
    if (value == null) return '-';
    if (typeof value === 'string') return value;
    return JSON.stringify(value);
  };

  return {
    id: row.id,
    user: row.user?.name || 'CargoTrace User',
    role: row.user?.role || 'user',
    action: row.action,
    model: row.auditable_type,
    model_id: String(row.auditable_id),
    old_val: valuesToText(row.old_values),
    new_val: valuesToText(row.new_values),
    ip: row.ip_address || '',
    time: row.created_at
  };
}

export async function loadPersistentData() {
  requireSupabase();
  const [shipmentResult, auditResult, notificationResult] = await Promise.all([
    supabase
      .from('shipments')
      .select('id, customer_id, shipment_number, status, app_data, created_at')
      .order('created_at', { ascending: false }),
    supabase
      .from('audit_logs')
      .select('id, user_id, action, auditable_type, auditable_id, old_values, new_values, created_at, user:users!audit_logs_user_id_fkey(name, role)')
      .order('created_at', { ascending: false })
      .limit(100),
    supabase
      .from('notifications')
      .select('id, title, message, type, is_read, created_at')
      .order('created_at', { ascending: false })
      .limit(50)
  ]);

  const shipmentRows = throwOnError(shipmentResult) || [];
  const auditRows = throwOnError(auditResult) || [];
  const notificationRows = throwOnError(notificationResult) || [];

  return {
    shipments: shipmentRows.map((row) => ({
      ...row.app_data,
      id: row.id,
      dbId: row.id,
      customer_id: row.customer_id,
      shipment_number: row.shipment_number,
      status: row.status
    })),
    auditLogs: auditRows.map(mapAuditLog),
    notifications: notificationRows.map((row) => ({
      id: row.id,
      title: row.title,
      msg: row.message,
      type: row.type,
      read: row.is_read,
      time: new Date(row.created_at).toLocaleString()
    }))
  };
}

export async function createPersistentShipment(shipment) {
  requireSupabase();

  const customer = throwOnError(await supabase
    .from('users')
    .select('id')
    .eq('email', shipment.customer_email.trim().toLowerCase())
    .single());
  const carrier = throwOnError(await supabase
    .from('carriers')
    .select('id')
    .eq('code', shipment.carrier_code)
    .single());
  const origin = throwOnError(await supabase
    .from('locations')
    .select('id')
    .eq('code', shipment.origin.code)
    .single());
  const destination = throwOnError(await supabase
    .from('locations')
    .select('id')
    .eq('code', shipment.destination.code)
    .single());

  const row = throwOnError(await supabase
    .from('shipments')
    .insert({
      shipment_number: shipment.shipment_number,
      customer_id: customer.id,
      carrier_id: carrier.id,
      origin_location_id: origin.id,
      destination_location_id: destination.id,
      cargo_type: shipment.cargo_type,
      total_weight_kg: shipment.weight_kg,
      total_volume_cbm: shipment.volume_cbm,
      status: shipment.status,
      expected_departure: shipment.expected_departure,
      expected_arrival: shipment.expected_arrival,
      estimated_arrival: shipment.estimated_arrival,
      is_delayed: shipment.is_delayed,
      delay_hours: shipment.delay_hours,
      delay_severity: shipment.delay_severity,
      app_data: shipment
    })
    .select('id')
    .single());

  return { ...shipment, id: row.id, dbId: row.id, customer_id: customer.id };
}

export async function savePersistentShipment(shipment) {
  requireSupabase();
  const dbId = shipment.dbId || shipment.id;

  return throwOnError(await supabase
    .from('shipments')
    .update({
      status: shipment.status,
      estimated_arrival: shipment.estimated_arrival || null,
      is_delayed: Boolean(shipment.is_delayed),
      delay_hours: Number(shipment.delay_hours || 0),
      delay_severity: shipment.delay_severity || 'NONE',
      app_data: shipment,
      updated_at: new Date().toISOString()
    })
    .eq('id', dbId)
    .select('id')
    .single());
}

export async function saveDemoPayment(shipmentId, financials) {
  requireSupabase();
  return throwOnError(await supabase.rpc('record_demo_payment', {
    p_shipment_id: shipmentId,
    p_financials: financials
  }));
}

export async function addPersistentAuditLog(log, profile, auditableId) {
  requireSupabase();
  return throwOnError(await supabase
    .from('audit_logs')
    .insert({
      user_id: profile.appUserId,
      action: log.action,
      auditable_type: log.model,
      auditable_id: auditableId,
      old_values: log.old_val,
      new_values: log.new_val
    })
    .select('id')
    .single());
}

export async function addPersistentNotification(notification, profile) {
  requireSupabase();
  return throwOnError(await supabase
    .from('notifications')
    .insert({
      user_id: profile.appUserId,
      title: notification.title,
      message: notification.msg,
      type: notification.type,
      is_read: false
    })
    .select('id, created_at')
    .single());
}
