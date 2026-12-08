export const FIRESTORE_COLLECTIONS = [
  {
    name: 'users',
    color: '#6366f1',
    documentId: 'Firebase Authentication UID',
    purpose: 'Profil aplikasi dan role pengguna. Password tetap dikelola Firebase Authentication.',
    access: 'Pengguna membuat profil customer sendiri. Hanya admin yang dapat mengubah role.',
    fields: [
      { name: 'uid', type: 'string', notes: 'Sama dengan UID Firebase Authentication.' },
      { name: 'name', type: 'string', notes: 'Nama lengkap pengguna.' },
      { name: 'email', type: 'string', notes: 'Email login yang dinormalisasi ke huruf kecil.' },
      { name: 'companyName', type: 'string', notes: 'Nama perusahaan pengguna.' },
      { name: 'role', type: 'string', notes: 'customer, operator, atau admin.' },
      { name: 'createdAt', type: 'timestamp', notes: 'Waktu profil dibuat.' }
    ],
    example: {
      uid: 'firebase-user-uid',
      name: 'Budi Santoso',
      email: 'budi@example.com',
      companyName: 'PT Contoh',
      role: 'customer',
      createdAt: 'Firestore Timestamp'
    }
  },
  {
    name: 'shipments',
    color: '#3b82f6',
    documentId: 'Firestore-generated document ID',
    purpose: 'Satu dokumen menyimpan data utama shipment serta detail operasional di dalam appData.',
    access: 'Operator/admin dapat mengelola shipment. Customer hanya dapat membaca shipment miliknya.',
    fields: [
      { name: 'customerUid', type: 'string', notes: 'UID customer; dipakai Firestore Rules untuk membatasi akses.' },
      { name: 'customerEmail', type: 'string', notes: 'Email customer yang terhubung ke shipment.' },
      { name: 'shipmentNumber', type: 'string', notes: 'Nomor pelacakan shipment.' },
      { name: 'status', type: 'string', notes: 'Status lifecycle shipment saat ini.' },
      { name: 'appData', type: 'map', notes: 'Detail shipment, tracking events, exceptions, dan financials.' },
      { name: 'createdAt / updatedAt', type: 'timestamp', notes: 'Waktu pembuatan dan perubahan terakhir.' }
    ],
    example: {
      customerUid: 'firebase-user-uid',
      shipmentNumber: 'TRC-2026-X892',
      status: 'IN_TRANSIT',
      appData: {
        cargo_type: 'Timber',
        tracking_events: [{ status: 'IN_TRANSIT', location: 'Port Phillip' }],
        exceptions: [],
        financials: { paymentStatus: 'PENDING' }
      },
      createdAt: 'Firestore Timestamp',
      updatedAt: 'Firestore Timestamp'
    }
  },
  {
    name: 'auditLogs',
    color: '#a855f7',
    documentId: 'Firestore-generated document ID',
    purpose: 'Riwayat perubahan operasional, seperti perubahan status dan exception.',
    access: 'Staff dapat menambahkan log; hanya admin yang dapat membaca seluruh audit log.',
    fields: [
      { name: 'userId / userName / userRole', type: 'string', notes: 'Identitas actor yang melakukan aksi.' },
      { name: 'action', type: 'string', notes: 'Jenis aksi, misalnya STATUS_TRANSITION.' },
      { name: 'auditableType / auditableId', type: 'string', notes: 'Jenis dan ID data yang berubah.' },
      { name: 'oldValues / newValues', type: 'string or map', notes: 'Nilai sebelum dan sesudah perubahan.' },
      { name: 'createdAt', type: 'timestamp', notes: 'Waktu aksi dicatat.' }
    ],
    example: {
      userId: 'firebase-user-uid',
      userName: 'Sarah Jenkins',
      userRole: 'operator',
      action: 'STATUS_TRANSITION',
      auditableType: 'Shipment',
      auditableId: 'shipment-document-id',
      oldValues: 'BOOKED',
      newValues: 'PICKED_UP',
      createdAt: 'Firestore Timestamp'
    }
  },
  {
    name: 'notifications',
    color: '#14b8a6',
    documentId: 'Firestore-generated document ID',
    purpose: 'Notifikasi aplikasi yang ditujukan kepada satu pengguna.',
    access: 'Pengguna hanya dapat membaca notifikasi miliknya sendiri.',
    fields: [
      { name: 'userId', type: 'string', notes: 'UID penerima notifikasi.' },
      { name: 'title / message', type: 'string', notes: 'Judul dan isi pesan.' },
      { name: 'type', type: 'string', notes: 'Kategori notifikasi aplikasi.' },
      { name: 'isRead', type: 'boolean', notes: 'Status baca notifikasi.' },
      { name: 'createdAt', type: 'timestamp', notes: 'Waktu notifikasi dibuat.' }
    ],
    example: {
      userId: 'firebase-user-uid',
      title: 'Shipment exception',
      message: 'A customs hold was recorded.',
      type: 'EXCEPTION',
      isRead: false,
      createdAt: 'Firestore Timestamp'
    }
  }
];
