// /src/theme/styles.js
import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#1976D2',
  danger: '#DC2626',
  gray: '#6b7280',
  border: '#E5E7EB',
  text: '#111827',
  bg: '#FFFFFF',
  cardBg: '#FFFFFF',
};

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 12 },

  input: {
    borderWidth: 1, borderColor: colors.border, paddingVertical: 12, paddingHorizontal: 14,
    borderRadius: 10, backgroundColor: '#fff', marginBottom: 10,
  },

  btn: {
    backgroundColor: colors.primary, paddingVertical: 12, paddingHorizontal: 16,
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700', letterSpacing: 0.5 },

  navBar: {
    flexDirection: 'row', gap: 8, padding: 10, borderBottomWidth: 1,
    borderBottomColor: colors.border, backgroundColor: '#F8FAFC',
  },
  navBtn: { backgroundColor: colors.primary, borderRadius: 10, paddingVertical: 8, paddingHorizontal: 12 },
  navBtnText: { color: '#fff', fontWeight: '700' },

  card: {
    borderWidth: 1, borderColor: colors.border, borderRadius: 14, backgroundColor: colors.cardBg,
    padding: 14, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 }, elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardPrice: { marginTop: 4, color: colors.text, fontWeight: '600' },

  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },

  btnSm: {
    backgroundColor: '#1D4ED8',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnDanger: {
    backgroundColor: colors.danger,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
  },

  muted: { color: colors.gray },
  price: { fontWeight: '600', color: colors.text },
  total: { fontSize: 18, fontWeight: '700', marginVertical: 10, color: colors.text },
});
