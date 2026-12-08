import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from 'firebase/firestore';
import { firebaseEnabled, firestore } from '../lib/firebase';

function requireFirebase() {
  if (!firebaseEnabled || !firestore) {
    throw new Error('Firebase belum dikonfigurasi. Isi variabel VITE_FIREBASE_* terlebih dahulu.');
  }
}

function profileFromData(uid, data) {
  const role = data.role || 'customer';
  return {
    ...data,
    id: uid,
    uid,
    appUserId: uid,
    company: data.companyName || '',
    title: role === 'admin'
      ? 'System Administrator'
      : role === 'operator'
        ? 'Logistics Operator'
        : 'Customer'
  };
}

function toIsoString(value) {
  if (value?.toDate) return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

function cleanFirestoreData(value) {
  if (Array.isArray(value)) return value.map(cleanFirestoreData);
  if (value && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, child]) => child !== undefined)
        .map(([key, child]) => [key, cleanFirestoreData(child)])
    );
  }
  return value;
}

export async function getAppProfile(authUser, initialProfile = {}) {
  requireFirebase();
  const profileRef = doc(firestore, 'users', authUser.uid);
  const snapshot = await getDoc(profileRef);
  const email = (authUser.email || '').trim().toLowerCase();
  const updates = {};

  if (initialProfile.name) updates.name = initialProfile.name.trim();
  if (initialProfile.companyName) updates.companyName = initialProfile.companyName.trim();
  if (['operator', 'admin'].includes(initialProfile.requestedRole)) {
    updates.requestedRole = initialProfile.requestedRole;
  }

  if (!snapshot.exists()) {
    const profile = {
      uid: authUser.uid,
      name: updates.name || authUser.displayName || email.split('@')[0] || 'CargoTrace User',
      email,
      role: 'customer',
      createdAt: serverTimestamp(),
      ...updates
    };
    await setDoc(profileRef, profile, { merge: true });
    return profileFromData(authUser.uid, profile);
  }

  if (Object.keys(updates).length) {
    await setDoc(profileRef, updates, { merge: true });
  }

  return profileFromData(authUser.uid, { ...snapshot.data(), ...updates });
}

function mapAuditLog(snapshot) {
  const row = snapshot.data();
  const valuesToText = (value) => {
    if (value == null) return '-';
    if (typeof value === 'string') return value;
    return JSON.stringify(value);
  };

  return {
    id: snapshot.id,
    user: row.userName || 'CargoTrace User',
    role: row.userRole || 'user',
    action: row.action,
    model: row.auditableType,
    model_id: String(row.auditableId || ''),
    old_val: valuesToText(row.oldValues),
    new_val: valuesToText(row.newValues),
    ip: '',
    time: toIsoString(row.createdAt)
  };
}

export async function loadPersistentData(profile) {
  requireFirebase();
  const shipmentCollection = collection(firestore, 'shipments');
  const shipmentQuery = profile.role === 'customer'
    ? query(shipmentCollection, where('customerUid', '==', profile.id))
    : shipmentCollection;
  const notificationQuery = query(
    collection(firestore, 'notifications'),
    where('userId', '==', profile.id)
  );
  const [shipmentResult, auditResult, notificationResult] = await Promise.all([
    getDocs(shipmentQuery),
    profile.role === 'admin' ? getDocs(collection(firestore, 'auditLogs')) : Promise.resolve(null),
    getDocs(notificationQuery)
  ]);

  const shipments = shipmentResult.docs.map((snapshot) => {
    const row = snapshot.data();
    return {
      ...(row.appData || {}),
      id: snapshot.id,
      dbId: snapshot.id,
      customer_id: row.customerUid,
      shipment_number: row.shipmentNumber || row.appData?.shipment_number,
      status: row.status || row.appData?.status
    };
  }).sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')));

  const auditLogs = auditResult
    ? auditResult.docs.map(mapAuditLog).sort((a, b) => b.time.localeCompare(a.time)).slice(0, 100)
    : [];
  const notifications = notificationResult.docs
    .map((snapshot) => {
      const row = snapshot.data();
      return {
        id: snapshot.id,
        title: row.title,
        msg: row.message,
        type: row.type,
        read: Boolean(row.isRead),
        time: new Date(toIsoString(row.createdAt)).toLocaleString(),
        createdAt: toIsoString(row.createdAt)
      };
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 50)
    .map(({ id, title, msg, type, read, time }) => ({ id, title, msg, type, read, time }));

  return { shipments, auditLogs, notifications };
}

export async function createPersistentShipment(shipment) {
  requireFirebase();
  const customerEmail = shipment.customer_email.trim().toLowerCase();
  const customers = await getDocs(query(
    collection(firestore, 'users'),
    where('email', '==', customerEmail)
  ));
  const customer = customers.docs[0];
  if (!customer) {
    throw new Error(`Akun customer dengan email ${customerEmail} belum terdaftar.`);
  }
  if (customer.data().role !== 'customer') {
    throw new Error(`Akun ${customerEmail} bukan Customer. Gunakan email akun dengan peran Customer.`);
  }

  const saved = await addDoc(collection(firestore, 'shipments'), {
    customerUid: customer.id,
    customerEmail,
    shipmentNumber: shipment.shipment_number,
    status: shipment.status,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    appData: cleanFirestoreData(shipment)
  });

  return { ...shipment, id: saved.id, dbId: saved.id, customer_id: customer.id };
}

export async function savePersistentShipment(shipment) {
  requireFirebase();
  const dbId = shipment.dbId || shipment.id;
  await updateDoc(doc(firestore, 'shipments', dbId), {
    status: shipment.status,
    estimatedArrival: shipment.estimated_arrival || null,
    isDelayed: Boolean(shipment.is_delayed),
    delayHours: Number(shipment.delay_hours || 0),
    delaySeverity: shipment.delay_severity || 'NONE',
    appData: cleanFirestoreData(shipment),
    updatedAt: serverTimestamp()
  });
}

export async function saveDemoPayment(shipmentId, financials) {
  requireFirebase();
  await updateDoc(doc(firestore, 'shipments', shipmentId), {
    'appData.financials': cleanFirestoreData(financials),
    updatedAt: serverTimestamp()
  });
}

export async function addPersistentAuditLog(log, profile, auditableId) {
  requireFirebase();
  const saved = await addDoc(collection(firestore, 'auditLogs'), {
    userId: profile.appUserId || profile.id,
    userName: profile.name,
    userRole: profile.role,
    action: log.action,
    auditableType: log.model,
    auditableId: String(auditableId || log.model_id || ''),
    oldValues: log.old_val,
    newValues: log.new_val,
    createdAt: serverTimestamp()
  });
  return { id: saved.id };
}

export async function addPersistentNotification(notification, profile) {
  requireFirebase();
  const saved = await addDoc(collection(firestore, 'notifications'), {
    userId: profile.appUserId || profile.id,
    title: notification.title,
    message: notification.msg,
    type: notification.type,
    isRead: false,
    createdAt: serverTimestamp()
  });
  return { id: saved.id, created_at: new Date().toISOString() };
}
