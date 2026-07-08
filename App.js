import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  FlatList, 
  SectionList, 
  SafeAreaView 
} from 'react-native';

// ==========================================
// I. DATA STATIS (HARDCODED)
// ==========================================

const DATA_MATKUL = [
  { id: '1', kode: 'IF-401', nama: 'Pemrograman Mobile', sks: 3, dosen: 'Dr. Ahmad Fauzi' },
  { id: '2', kode: 'IF-312', nama: 'Basis Data Lanjut', sks: 3, dosen: 'Dr. Sari Dewi' },
  { id: '3', kode: 'IF-405', nama: 'Kecerdasan Buatan', sks: 3, dosen: 'Dr. Rizal Hakim' },
  { id: '4', kode: 'IF-308', nama: 'Jaringan Komputer', sks: 2, dosen: 'Dr. Putri Indah' },
  { id: '5', kode: 'IF-402', nama: 'Rekayasa Perangkat Lunak', sks: 3, dosen: 'Dr. Hendra Putra' },
];

const DATA_PERTEMUAN = [
  { id: 'p1', matkul: 'Pemrograman Mobile', ke: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2025' },
  { id: 'p2', matkul: 'Basis Data Lanjut', ke: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025' },
  { id: 'p3', matkul: 'Kecerdasan Buatan', ke: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025' },
  { id: 'p4', matkul: 'Pemrograman Mobile', ke: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025' },
  { id: 'p5', matkul: 'Basis Data Lanjut', ke: 2, topik: 'Normalisasi Database', tanggal: '12 Sep 2025' },
  { id: 'p6', matkul: 'Kecerdasan Buatan', ke: 2, topik: 'Searching Algorithm', tanggal: '13 Sep 2025' },
  { id: 'p7', matkul: 'Jaringan Komputer', ke: 1, topik: 'OSI Layer & TCP/IP', tanggal: '15 Sep 2025' },
  { id: 'p8', matkul: 'Rekayasa Perangkat Lunak', ke: 1, topik: 'SDLC & Agile Method', tanggal: '16 Sep 2025' },
  { id: 'p9', matkul: 'Pemrograman Mobile', ke: 3, topik: 'Handling Lists & State', tanggal: '18 Sep 2025' },
  { id: 'p10', matkul: 'Jaringan Komputer', ke: 2, topik: 'IP Addressing & Subnetting', tanggal: '22 Sep 2025' },
];

const DATA_JADWAL_HARIAN = [
  {
    title: 'Senin',
    data: [
      { id: 'j1', matkul: 'Pemrograman Mobile', ruangan: 'Ruang A201', jam: '08.00 - 10.30' },
      { id: 'j2', matkul: 'Kecerdasan Buatan', ruangan: 'Ruang B102', jam: '13.00 - 15.30' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 'j3', matkul: 'Basis Data Lanjut', ruangan: 'Ruang C301', jam: '09.00 - 11.30' },
      { id: 'j4', matkul: 'Jaringan Komputer', ruangan: 'Lab Jaringan', jam: '13.00 - 14.40' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 'j5', matkul: 'Rekayasa Perangkat Lunak', ruangan: 'Ruang A301', jam: '10.00 - 12.30' },
    ],
  },
];

export default function App() {
  return (
    <SafeAreaView style={styles.outerContainer}>
      <ScrollView>
        
        <View style={styles.appHeader}>
          <Text style={styles.appHeaderSubtitle}>Jadwal Kuliah</Text>
        </View>

        {/* A. HALAMAN RINGKASAN MATA KULIAH (.map()) */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Ringkasan Matkul Semester Ini</Text>
          {DATA_MATKUL.map((item) => (
            <View key={item.id} style={styles.cardMatkul}>
              <Text style={styles.namaMatkul}>{item.nama}</Text>
              <Text style={styles.detailMatkul}>{item.kode} - {item.sks} SKS - {item.dosen}</Text>
            </View>
          ))}
        </View>

        {/* B. HALAMAN DAFTAR PERTEMUAN (FlatList) */}
        <View style={styles.sectionContainer}>
          <FlatList
            data={DATA_PERTEMUAN}
            scrollEnabled={false} 
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.itemPertemuan}>
                <Text style={styles.textPertemuanMatkul}>{item.matkul} — Pertemuan {item.ke}</Text>
                <Text style={styles.textPertemuanTopik}>{item.topik} - {item.tanggal}</Text>
              </View>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListHeaderComponent={() => (
              <View style={styles.flatListHeader}>
                <Text style={styles.sectionTitle}>Daftar Pertemuan</Text>
                <Text style={styles.flatListHeaderSub}>Total {DATA_PERTEMUAN.length} Pertemuan - Semester Ganjil</Text>
              </View>
            )}
            ListEmptyComponent={() => (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>Tidak ada data pertemuan tersedia.</Text>
              </View>
            )}
          />
        </View>

        {/* C. HALAMAN JADWAL PER HARI (SectionList) */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Jadwal Per Hari</Text>
          <SectionList
            sections={DATA_JADWAL_HARIAN}
            scrollEnabled={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.cardJadwal}>
                <Text style={styles.jadwalMatkul}>{item.matkul}</Text>
                <Text style={styles.jadwalDetail}>{item.ruangan} - {item.jam}</Text>
              </View>
            )}
            renderSectionHeader={({ section: { title } }) => (
              <View style={styles.hariHeaderContainer}>
                <Text style={styles.hariHeaderText}>{title}</Text>
              </View>
            )}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 40,
  },
  appHeader: {
    padding: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#e9ecef',
    backgroundColor: '#fff',
  },
  appHeaderSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6c757d',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  sectionContainer: {
    padding: 16,
    backgroundColor: '#fff',
    marginTop: 12,
    marginHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 12,
  },
  cardMatkul: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  namaMatkul: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0d6efd',
  },
  detailMatkul: {
    fontSize: 13,
    color: '#495057',
    marginTop: 4,
  },
  flatListHeader: {
    marginBottom: 8,
  },
  flatListHeaderSub: {
    fontSize: 12,
    color: '#6c757d',
    marginTop: -8,
    marginBottom: 8,
  },
  itemPertemuan: {
    paddingVertical: 10,
  },
  textPertemuanMatkul: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
  },
  textPertemuanTopik: {
    fontSize: 13,
    color: '#6c757d',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#e9ecef',
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: '#6c757d',
  },
  hariHeaderContainer: {
    backgroundColor: '#e9ecef',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 4,
    marginTop: 10,
    marginBottom: 6,
  },
  hariHeaderText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#495057',
  },
  cardJadwal: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 6,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#dee2e6',
    marginLeft: 4,
  },
  jadwalMatkul: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
  },
  jadwalDetail: {
    fontSize: 12,
    color: '#6c757d',
    marginTop: 2,
  },
});
