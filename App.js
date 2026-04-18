import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Platform,
  Image,
  Alert,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

const AsyncStorage = Platform.OS !== 'web' ? require('@react-native-async-storage/async-storage').default : null;

// Storage wrapper for Web and Native
const Storage = {
  getItem: async (key) => {
    if (Platform.OS === 'web') {
      return localStorage.getItem(key);
    }
    return await AsyncStorage.getItem(key);
  },
  setItem: async (key, value) => {
    if (Platform.OS === 'web') {
      localStorage.setItem(key, value);
      return;
    }
    await AsyncStorage.setItem(key, value);
  },
  removeItem: async (key) => {
    if (Platform.OS === 'web') {
      localStorage.removeItem(key);
      return;
    }
    await AsyncStorage.removeItem(key);
  },
};

import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { Colors, Typography, Spacing, Roundness } from './constants/Theme';

const { width } = Dimensions.get('window');

// --- CONSTANTS ---
const NJOP_BUILDING_RATE = 1200000;
const NJOP_LAND_RATE = 128000;
const NJOPTKP = 10000000;

// --- COMPONENTS ---

const Header = ({ title, onBack, rightElement, showBack = true }) => (
  <View style={styles.headerWrapper}>
    <BlurView intensity={Platform.OS === 'ios' ? 80 : 100} tint="light" style={styles.header}>
      {showBack ? (
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <MaterialIcons name="arrow-back" size={24} color={Colors.primary} />
        </TouchableOpacity>
      ) : (
        <View style={{ width: 40 }} />
      )}
      <Text style={styles.headerTitle}>{title}</Text>
      {rightElement || <View style={{ width: 40 }} />}
    </BlurView>
  </View>
);

const ProgressBar = ({ currentStep, totalSteps }) => (
  <View style={styles.progressContainer}>
    <View style={styles.progressBarTrack}>
      <View 
        style={[
          styles.progressBarFill, 
          { width: `${(currentStep / totalSteps) * 100}%` }
        ]} 
      />
    </View>
    <Text style={[styles.progressText, Typography.labelSm]}>Step {currentStep} of {totalSteps}</Text>
  </View>
);

const BottomNav = ({ activeTab, onTabChange }) => (
  <View style={styles.bottomNav}>
    <TouchableOpacity 
      style={activeTab === 'home' ? styles.navItemActive : styles.navItem}
      onPress={() => onTabChange('home')}
    >
      <MaterialIcons name="home" size={24} color={activeTab === 'home' ? Colors.onPrimary : Colors.onSurfaceVariant} />
      {activeTab === 'home' && <Text style={styles.navTextActive}>Beranda</Text>}
    </TouchableOpacity>
    <TouchableOpacity 
      style={activeTab === 'services' ? styles.navItemActive : styles.navItem}
      onPress={() => onTabChange('services')}
    >
      <MaterialIcons name="grid-view" size={24} color={activeTab === 'services' ? Colors.onPrimary : Colors.onSurfaceVariant} />
      {activeTab === 'services' && <Text style={styles.navTextActive}>Layanan</Text>}
    </TouchableOpacity>
    <TouchableOpacity 
      style={activeTab === 'history' ? styles.navItemActive : styles.navItem}
      onPress={() => onTabChange('history')}
    >
      <MaterialIcons name="receipt-long" size={24} color={activeTab === 'history' ? Colors.onPrimary : Colors.onSurfaceVariant} />
      {activeTab === 'history' && <Text style={styles.navTextActive}>Riwayat</Text>}
    </TouchableOpacity>
    <TouchableOpacity 
      style={activeTab === 'profile' ? styles.navItemActive : styles.navItem}
      onPress={() => onTabChange('profile')}
    >
      <MaterialIcons name="person" size={24} color={activeTab === 'profile' ? Colors.onPrimary : Colors.onSurfaceVariant} />
      {activeTab === 'profile' && <Text style={styles.navTextActive}>Profil</Text>}
    </TouchableOpacity>
  </View>
);

// --- SCREENS ---

const HomeScreen = ({ onSelectService }) => {
  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.homeHeader}>
        <View style={styles.userInfo}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvjhXhLdNt6wTiLu7bmBRkcGycoHmMPfsuZrp-rhy1RW3ayBPxAFKUzJv3kLeZ445XSHGyXl0g-r6XGr_r5VILWUhyyBucFYHUNq71PYmqA6_vNNRLhvbZitB_oZ2SKnrjbJdSPUXcr6AeeSP0u7N31HjZH5WvpjtX36yQQ_-U_JezYnFtY5m0f18aDB1z4Up1m_oOqwl_xoFnj9GAV9lniZFVuDsAlFarcFwfJg-aJTfzHEBK6My0LEujRfTl8P2qkdRT_xaKGL0' }}
              style={styles.avatar}
            />
          </View>
          <View>
            <Text style={[styles.welcomeText, Typography.bodySm]}>Selamat Datang,</Text>
            <Text style={[styles.userName, Typography.titleMd]}>Budi Santoso</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <MaterialIcons name="notifications-none" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContentHome} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[Colors.primary, Colors.primaryContainer]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.billCard}>
          <Text style={[styles.billLabel, Typography.labelSm]}>Total Tagihan Pajak Anda</Text>
          <Text style={[styles.billAmount, Typography.displaySm]}>Rp 1.250.000</Text>
          <View style={styles.dueTag}>
            <MaterialIcons name="warning" size={14} color={Colors.onPrimary} />
            <Text style={[styles.dueText, Typography.bodySm]}> Jatuh tempo 30 September 2024</Text>
          </View>
          <TouchableOpacity style={styles.payButton}>
            <Text style={[styles.payButtonText, Typography.titleSm]}>Bayar Sekarang</Text>
          </TouchableOpacity>
        </LinearGradient>

        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionTitle, Typography.headlineSm]}>Layanan Pajak Paser</Text>
          <View style={styles.servicesGrid}>
            {[
              { id: 'hiburan', name: 'Hiburan', icon: 'movie' },
              { id: 'reklame', name: 'Reklame', icon: 'campaign' },
              { id: 'parkir', name: 'Parkir', icon: 'local-parking' },
              { id: 'pbb', name: 'PBB', icon: 'home-work', highlight: true },
              { id: 'bphtb', name: 'BPHTB', icon: 'real-estate-agent' },
              { id: 'penerangan', name: 'Penerangan', icon: 'lightbulb' },
              { id: 'hotel', name: 'Hotel', icon: 'hotel' },
              { id: 'lainnya', name: 'Lainnya', icon: 'apps' },
            ].map((service) => (
              <TouchableOpacity 
                key={service.id} 
                style={styles.serviceItem}
                onPress={() => onSelectService(service.id === 'hiburan' ? 'calculator' : service.id === 'pbb' ? 'pbb' : 'home')}
              >
                <View style={[styles.serviceIconContainer, service.highlight && styles.highlightService]}>
                  <MaterialIcons name={service.icon} size={service.highlight ? 28 : 24} color={service.highlight ? Colors.onPrimary : Colors.primary} />
                </View>
                <Text style={[styles.serviceName, Typography.labelSm]}>{service.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, Typography.headlineSm]}>Info Terbaru</Text>
            <TouchableOpacity><Text style={styles.seeAllText}>Lihat Semua</Text></TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.newsCard}>
            <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqcRtYu-0dmAz7MEYxvBy2KyvRZeSut-kza7azV5CwBPbL4-BWuLtUCQDMFGeLJn9t8AgwfoToobDXhgbotsjqYRwKeqEsT9ookQJ5ViZ3nMTDr0-7CS7XewwPp5CNODdgngwCmSYNDVTRt5MxRtRz1qoZE2ecCHl8u7BRcCD-TYC5P9uPDgawXPhggr7-PFjSfonAwD9T0RLj3W9Nywmq6ZrEAfVh3VKKke2iWqilyKy69VLzHdExd-lAMUB_wtkMA4I6aIg3AIQ' }} style={styles.newsImage} />
            <View style={styles.newsContent}>
              <View style={styles.newsTag}><Text style={styles.newsTagText}>Pengumuman</Text></View>
              <Text style={[styles.newsTitle, Typography.titleSm]} numberOfLines={2}>Diskon Pajak PBB Hingga 20% Berlaku Sampai Akhir Bulan</Text>
              <Text style={styles.newsDate}>Hari ini</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const HistoryScreen = ({ history, onClear }) => {
  return (
    <View style={styles.screenContainer}>
      <Header title="Riwayat Estimasi" showBack={false} />
      <ScrollView contentContainerStyle={styles.scrollContentHistory} showsVerticalScrollIndicator={false}>
        {history.length === 0 ? (
          <View style={styles.emptyHistory}>
            <MaterialIcons name="history" size={64} color={Colors.outlineVariant} />
            <Text style={[styles.emptyText, Typography.bodyLg]}>Belum ada riwayat estimasi.</Text>
          </View>
        ) : (
          <>
            <TouchableOpacity style={styles.clearButton} onPress={onClear}>
              <Text style={styles.clearButtonText}>Hapus Semua</Text>
            </TouchableOpacity>
            {history.map((item, index) => (
              <View key={index} style={styles.historyCard}>
                <View style={styles.historyHeader}>
                  <Text style={[styles.historyType, Typography.titleSm]}>{item.type}</Text>
                  <Text style={[styles.historyDate, Typography.bodySm]}>{item.date}</Text>
                </View>
                <View style={styles.historyDivider} />
                <View style={styles.historyRow}>
                  <Text style={[styles.historyLabel, Typography.bodySm]}>{item.type === 'PBB' ? 'NJOP' : 'Omset'}</Text>
                  <Text style={[styles.historyValue, Typography.bodyLg]}>Rp {item.omset}</Text>
                </View>
                <View style={styles.historyRow}>
                  <Text style={[styles.historyLabel, Typography.bodySm]}>Pajak</Text>
                  <Text style={[styles.historyResult, Typography.titleMd]}>Rp {item.result}</Text>
                </View>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
};

const CalculatorScreen = ({ onBack, onSave }) => {
  const [grossIncome, setGrossIncome] = useState('50.000.000');
  const [taxRate, setTaxRate] = useState('10');
  const [result, setResult] = useState('5.000.000');

  const formatCurrency = (value) => {
    if (!value) return '';
    const number = value.replace(/\D/g, '');
    return number.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const handleGrossIncomeChange = (text) => {
    setGrossIncome(formatCurrency(text));
  };

  const handleCalculate = () => {
    const income = parseFloat(grossIncome.replace(/\./g, '')) || 0;
    const rate = parseFloat(taxRate) || 0;
    const tax = income * (rate / 100);
    setResult(formatCurrency(tax.toString()));
  };

  const handleSave = () => {
    const data = {
      type: 'Pajak Hiburan',
      omset: grossIncome,
      result: result,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    };
    onSave(data);
  };

  return (
    <View style={styles.screenContainer}>
      <Header title="Kalkulator Pajak" onBack={onBack} />
      <View style={styles.backgroundAccent} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <Text style={[styles.heroTitle, Typography.displaySm]}>Pajak Hiburan</Text>
          <Text style={[styles.heroSubtitle, Typography.bodyLg]}>Estimasi kewajiban pajak hiburan Anda dengan cepat, akurat, dan transparan.</Text>
        </View>
        <View style={styles.formCard}>
          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, Typography.titleSm]}>Pendapatan Kotor</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputPrefix}>Rp</Text>
              <TextInput style={[styles.input, Typography.bodyLg]} value={grossIncome} onChangeText={handleGrossIncomeChange} keyboardType="numeric" placeholder="0" placeholderTextColor={Colors.onSurfaceVariant + '80'} />
            </View>
          </View>
          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, Typography.titleSm]}>Tarif Pajak</Text>
            <View style={styles.inputWrapper}>
              <TextInput style={[styles.input, Typography.bodyLg, { paddingLeft: Spacing.md }]} value={taxRate} onChangeText={setTaxRate} keyboardType="numeric" placeholder="0" placeholderTextColor={Colors.onSurfaceVariant + '80'} />
              <Text style={styles.inputSuffix}>%</Text>
            </View>
          </View>
          <TouchableOpacity activeOpacity={0.8} onPress={handleCalculate}>
            <LinearGradient colors={[Colors.primary, Colors.primaryContainer]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.calculateButton}>
              <Text style={[styles.calculateButtonText, Typography.titleMd]}>Hitung Pajak</Text>
            </LinearGradient>
          </TouchableOpacity>
          <Text style={[styles.legalBasisText, Typography.bodySm]}>Dasar: Perda No. 1 Tahun 2024 tentang Pajak Daerah Kabupaten Paser</Text>
        </View>
        <View style={styles.resultCard}>
          <LinearGradient colors={[Colors.primary, Colors.primaryContainer]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.resultAccent} />
          <Text style={[styles.resultLabel, Typography.titleSm]}>Estimasi Pajak Terutang</Text>
          <View style={styles.resultValueWrapper}>
            <Text style={[styles.resultCurrency, Typography.headlineSm]}>Rp</Text>
            <Text style={[styles.resultValue, Typography.displaySm]} numberOfLines={1}>{result}</Text>
          </View>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <MaterialIcons name="save" size={20} color={Colors.primary} />
            <Text style={[styles.saveButtonText, Typography.titleSm]}>Simpan Estimasi</Text>
          </TouchableOpacity>
          <View style={styles.infoBox}>
            <MaterialIcons name="info" size={18} color={Colors.primary} style={styles.infoIcon} />
            <Text style={[styles.infoText, Typography.bodySm]}>Nilai ini merupakan estimasi berdasarkan rumus (Omset x Tarif 10%) sesuai Perda No. 1 Tahun 2024. Silakan lanjutkan untuk proses pelaporan resmi.</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const PBBCalculatorScreen = ({ onBack, onSave }) => {
  const [step, setStep] = useState(1);
  const [landArea, setLandArea] = useState('');
  const [buildingArea, setBuildingArea] = useState('');
  const [landLength, setLandLength] = useState('');
  const [landWidth, setLandWidth] = useState('');
  const [buildingLength, setBuildingLength] = useState('');
  const [buildingWidth, setBuildingWidth] = useState('');

  // Calculations
  const calculateTotalNJOP = () => {
    const lArea = landArea ? parseFloat(landArea) : (parseFloat(landLength) * parseFloat(landWidth)) || 0;
    const bArea = buildingArea ? parseFloat(buildingArea) : (parseFloat(buildingLength) * parseFloat(buildingWidth)) || 0;
    
    const njopLand = lArea * NJOP_LAND_RATE;
    const njopBuilding = bArea * NJOP_BUILDING_RATE;
    return { njopLand, njopBuilding, total: njopLand + njopBuilding, lArea, bArea };
  };

  const njopData = calculateTotalNJOP();
  const njkp = Math.max(0, njopData.total - NJOPTKP);
  const tariff = njkp > 1000000000 ? 0.002 : 0.001;
  const pbb = njkp * tariff;

  const formatCurr = (num) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View style={styles.formCard}>
            <Text style={[styles.stepTitle, Typography.titleMd]}>Input Luas Tanah & Bangunan</Text>
            
            <Text style={[styles.inputLabel, Typography.titleSm]}>Luas Tanah (m²)</Text>
            <View style={styles.row}>
              <TextInput style={[styles.inputHalf, Typography.bodyLg]} placeholder="Luas" value={landArea} onChangeText={setLandArea} keyboardType="numeric" />
              <Text style={styles.orText}>atau</Text>
              <TextInput style={[styles.inputSmall, Typography.bodyLg]} placeholder="P" value={landLength} onChangeText={setLandLength} keyboardType="numeric" />
              <TextInput style={[styles.inputSmall, Typography.bodyLg]} placeholder="L" value={landWidth} onChangeText={setLandWidth} keyboardType="numeric" />
            </View>

            <Text style={[styles.inputLabel, Typography.titleSm, { marginTop: Spacing.md }]}>Luas Bangunan (m²)</Text>
            <View style={styles.row}>
              <TextInput style={[styles.inputHalf, Typography.bodyLg]} placeholder="Luas" value={buildingArea} onChangeText={setBuildingArea} keyboardType="numeric" />
              <Text style={styles.orText}>atau</Text>
              <TextInput style={[styles.inputSmall, Typography.bodyLg]} placeholder="P" value={buildingLength} onChangeText={setBuildingLength} keyboardType="numeric" />
              <TextInput style={[styles.inputSmall, Typography.bodyLg]} placeholder="L" value={buildingWidth} onChangeText={setBuildingWidth} keyboardType="numeric" />
            </View>

            <TouchableOpacity style={styles.nextButton} onPress={() => setStep(2)}>
              <Text style={styles.nextButtonText}>Lanjut ke NJOP</Text>
            </TouchableOpacity>
          </View>
        );
      case 2:
        return (
          <View style={styles.formCard}>
            <Text style={[styles.stepTitle, Typography.titleMd]}>Perhitungan NJOP</Text>
            <View style={styles.dataRow}>
              <Text style={Typography.bodyMd}>NJOP Tanah ({njopData.lArea} m² x 128rb)</Text>
              <Text style={Typography.titleSm}>Rp {formatCurr(njopData.njopLand)}</Text>
            </View>
            <View style={styles.dataRow}>
              <Text style={Typography.bodyMd}>NJOP Bangunan ({njopData.bArea} m² x 1.2jt)</Text>
              <Text style={Typography.titleSm}>Rp {formatCurr(njopData.njopBuilding)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={Typography.titleMd}>Total NJOP</Text>
              <Text style={[Typography.titleMd, { color: Colors.primary }]}>Rp {formatCurr(njopData.total)}</Text>
            </View>
            <View style={styles.row}>
              <TouchableOpacity style={styles.prevButton} onPress={() => setStep(1)}><Text style={styles.prevButtonText}>Kembali</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.nextButton, { flex: 1 }]} onPress={() => setStep(3)}><Text style={styles.nextButtonText}>Lanjut ke NJKP</Text></TouchableOpacity>
            </View>
          </View>
        );
      case 3:
        return (
          <View style={styles.formCard}>
            <Text style={[styles.stepTitle, Typography.titleMd]}>Perhitungan NJKP</Text>
            <View style={styles.dataRow}>
              <Text style={Typography.bodyMd}>Total NJOP</Text>
              <Text style={Typography.titleSm}>Rp {formatCurr(njopData.total)}</Text>
            </View>
            <View style={styles.dataRow}>
              <Text style={Typography.bodyMd}>NJOPTKP (Potongan)</Text>
              <Text style={[Typography.titleSm, { color: Colors.error }]}>- Rp {formatCurr(NJOPTKP)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={Typography.titleMd}>NJKP</Text>
              <Text style={[Typography.titleMd, { color: Colors.primary }]}>Rp {formatCurr(njkp)}</Text>
            </View>
            <View style={styles.row}>
              <TouchableOpacity style={styles.prevButton} onPress={() => setStep(2)}><Text style={styles.prevButtonText}>Kembali</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.nextButton, { flex: 1 }]} onPress={() => setStep(4)}><Text style={styles.nextButtonText}>Lihat Hasil PBB</Text></TouchableOpacity>
            </View>
          </View>
        );
      case 4:
        return (
          <View style={styles.resultCard}>
            <LinearGradient colors={[Colors.primary, Colors.primaryContainer]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.resultAccent} />
            <Text style={[styles.resultLabel, Typography.titleSm]}>Estimasi PBB Terutang</Text>
            <View style={styles.resultValueWrapper}>
              <Text style={[styles.resultCurrency, Typography.headlineSm]}>Rp</Text>
              <Text style={[styles.resultValue, Typography.displaySm]} numberOfLines={1}>{formatCurr(pbb)}</Text>
            </View>
            <View style={styles.infoBox}>
              <Text style={Typography.bodySm}>
                Tarif: {tariff * 100}% dari NJKP (NJKP {njkp > 1000000000 ? '> 1 Miliar' : '<= 1 Miliar'})
              </Text>
            </View>
            <TouchableOpacity style={styles.saveButton} onPress={() => {
              onSave({
                type: 'PBB',
                omset: formatCurr(njopData.total),
                result: formatCurr(pbb),
                date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
              });
            }}>
              <MaterialIcons name="save" size={20} color={Colors.primary} />
              <Text style={[styles.saveButtonText, Typography.titleSm]}>Simpan Estimasi</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.prevButton} onPress={() => setStep(3)}><Text style={styles.prevButtonText}>Ulangi Perhitungan</Text></TouchableOpacity>
          </View>
        );
    }
  };

  return (
    <View style={styles.screenContainer}>
      <Header title="Kalkulator PBB" onBack={onBack} />
      <View style={styles.backgroundAccent} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ProgressBar currentStep={step} totalSteps={4} />
        {renderStep()}
      </ScrollView>
    </View>
  );
};

export default function App() {
  const [fontsLoaded] = useFonts({ PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold });
  const [currentScreen, setCurrentScreen] = useState('home');
  const [history, setHistory] = useState([]);

  useEffect(() => { loadHistory(); }, []);

  const loadHistory = async () => {
    const saved = await Storage.getItem('tax_history');
    if (saved) setHistory(JSON.parse(saved));
  };

  const saveToHistory = async (data) => {
    const newHistory = [data, ...history];
    setHistory(newHistory);
    await Storage.setItem('tax_history', JSON.stringify(newHistory));
    Alert.alert('Berhasil', 'Estimasi pajak telah disimpan.');
  };

  const clearHistory = async () => {
    Alert.alert('Hapus Riwayat', 'Yakin?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus', style: 'destructive', onPress: async () => { await Storage.removeItem('tax_history'); setHistory([]); } }
    ]);
  };

  if (!fontsLoaded) return null;

  const renderContent = () => {
    switch (currentScreen) {
      case 'home': return <HomeScreen onSelectService={setCurrentScreen} />;
      case 'calculator': return <CalculatorScreen onBack={() => setCurrentScreen('home')} onSave={saveToHistory} />;
      case 'pbb': return <PBBCalculatorScreen onBack={() => setCurrentScreen('home')} onSave={saveToHistory} />;
      case 'history': return <HistoryScreen history={history} onClear={clearHistory} />;
      default: return <HomeScreen onSelectService={setCurrentScreen} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderContent()}
      {(currentScreen === 'home' || currentScreen === 'history') && <BottomNav activeTab={currentScreen} onTabChange={setCurrentScreen} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surface },
  screenContainer: { flex: 1 },
  backgroundAccent: { position: 'absolute', top: 0, left: 0, right: 0, height: 442, backgroundColor: Colors.primary + '0D' },
  headerWrapper: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, backgroundColor: Platform.OS === 'ios' ? 'transparent' : Colors.surface + 'CC' },
  backButton: { padding: Spacing.sm, marginLeft: -Spacing.sm, borderRadius: Roundness.full },
  headerTitle: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 16, color: Colors.primary },
  scrollContent: { paddingHorizontal: Spacing.lg, paddingTop: 100, paddingBottom: Spacing.xxl },
  homeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, backgroundColor: Colors.surface },
  userInfo: { flexDirection: 'row', alignItems: 'center' },
  avatarContainer: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.surfaceContainerHigh, marginRight: Spacing.md, overflow: 'hidden' },
  avatar: { width: '100%', height: '100%' },
  welcomeText: { color: Colors.onSurfaceVariant },
  userName: { color: Colors.primary, fontFamily: 'PlusJakartaSans_800ExtraBold' },
  notificationButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.surfaceContainerLowest, alignItems: 'center', justifyContent: 'center', elevation: 2, shadowColor: Colors.onSurface, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
  scrollContentHome: { paddingHorizontal: Spacing.lg, paddingBottom: 120 },
  billCard: { borderRadius: Roundness.xl, padding: Spacing.lg, marginTop: Spacing.md, marginBottom: Spacing.xl, elevation: 4, shadowColor: Colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.15, shadowRadius: 16 },
  billLabel: { color: Colors.onPrimary, opacity: 0.9 },
  billAmount: { color: Colors.onPrimary, marginVertical: Spacing.xs },
  dueTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: Roundness.full, alignSelf: 'flex-start', marginBottom: Spacing.md },
  dueText: { color: Colors.onPrimary },
  payButton: { backgroundColor: Colors.surfaceContainerLowest, paddingVertical: Spacing.md, borderRadius: Roundness.full, alignItems: 'center' },
  payButtonText: { color: Colors.primary, fontFamily: 'PlusJakartaSans_700Bold' },
  sectionContainer: { marginBottom: Spacing.xl },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  sectionTitle: { color: Colors.onSurface, marginBottom: Spacing.md },
  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', backgroundColor: Colors.surfaceContainerLow, padding: Spacing.lg, borderRadius: Roundness.xl },
  serviceItem: { width: '22%', alignItems: 'center', marginBottom: Spacing.lg },
  serviceIconContainer: { width: 54, height: 54, borderRadius: Roundness.xl, backgroundColor: Colors.surfaceContainerLowest, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xs, elevation: 1, shadowColor: Colors.onSurface, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 4 },
  highlightService: { backgroundColor: Colors.primaryContainer, width: 60, height: 60, marginTop: -3 },
  serviceName: { color: Colors.onSurfaceVariant, textAlign: 'center' },
  seeAllText: { color: Colors.primary, fontFamily: 'PlusJakartaSans_700Bold' },
  newsCard: { flexDirection: 'row', backgroundColor: Colors.surfaceContainerLowest, borderRadius: Roundness.xl, padding: Spacing.md, alignItems: 'center', elevation: 2, shadowColor: Colors.onSurface, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 12 },
  newsImage: { width: 80, height: 80, borderRadius: Roundness.md, marginRight: Spacing.md },
  newsContent: { flex: 1 },
  newsTag: { backgroundColor: Colors.primaryContainer + '20', paddingHorizontal: Spacing.sm, paddingVertical: 2, borderRadius: Roundness.full, alignSelf: 'flex-start', marginBottom: 4 },
  newsTagText: { color: Colors.primary, fontSize: 10, fontFamily: 'PlusJakartaSans_700Bold' },
  newsTitle: { color: Colors.onSurface },
  newsDate: { color: Colors.onSurfaceVariant, fontSize: 10, marginTop: 4 },
  scrollContentHistory: { paddingHorizontal: Spacing.lg, paddingTop: 100, paddingBottom: 120 },
  emptyHistory: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 100 },
  emptyText: { color: Colors.onSurfaceVariant, marginTop: Spacing.md },
  historyCard: { backgroundColor: Colors.surfaceContainerLowest, borderRadius: Roundness.xl, padding: Spacing.lg, marginBottom: Spacing.md, elevation: 2, shadowColor: Colors.onSurface, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 8 },
  historyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  historyType: { color: Colors.primary },
  historyDate: { color: Colors.onSurfaceVariant },
  historyDivider: { height: 1, backgroundColor: Colors.outlineVariant, opacity: 0.3, marginBottom: Spacing.sm },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  historyLabel: { color: Colors.onSurfaceVariant },
  historyValue: { color: Colors.onSurface },
  historyResult: { color: Colors.primary },
  clearButton: { alignSelf: 'flex-end', marginBottom: Spacing.md },
  clearButtonText: { color: Colors.error, fontFamily: 'PlusJakartaSans_600SemiBold' },
  saveButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.primary + '1A', paddingVertical: Spacing.md, borderRadius: Roundness.md, marginTop: Spacing.lg, marginBottom: Spacing.sm },
  saveButtonText: { color: Colors.primary, marginLeft: Spacing.sm },
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: Colors.surfaceContainerLowest, paddingBottom: Platform.OS === 'ios' ? 30 : 20, paddingTop: 15, borderTopLeftRadius: 30, borderTopRightRadius: 30, elevation: 20, shadowColor: Colors.onSurface, shadowOffset: { width: 0, height: -10 }, shadowOpacity: 0.1, shadowRadius: 24 },
  navItem: { alignItems: 'center', paddingHorizontal: 20 },
  navItemActive: { backgroundColor: Colors.primaryContainer, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 30 },
  navTextActive: { fontSize: 12, color: Colors.onPrimary, marginLeft: 8, fontFamily: 'PlusJakartaSans_700Bold' },
  heroSection: { marginBottom: Spacing.xxl },
  heroTitle: { color: Colors.onSurface, marginBottom: Spacing.xs },
  heroSubtitle: { color: Colors.onSurfaceVariant, maxWidth: '90%' },
  formCard: { backgroundColor: Colors.surfaceContainerLow, borderRadius: Roundness.xl, padding: Spacing.lg, marginBottom: Spacing.xxl },
  inputGroup: { marginBottom: Spacing.lg },
  inputLabel: { color: Colors.onSurface, marginBottom: Spacing.sm },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfaceContainerHigh, borderRadius: Roundness.md, height: 56 },
  inputPrefix: { paddingLeft: Spacing.md, fontSize: 16, fontFamily: 'PlusJakartaSans_700Bold', color: Colors.onSurfaceVariant },
  inputSuffix: { paddingRight: Spacing.md, fontSize: 16, fontFamily: 'PlusJakartaSans_700Bold', color: Colors.onSurfaceVariant },
  inputIcon: { paddingLeft: Spacing.md },
  input: { flex: 1, height: '100%', paddingHorizontal: Spacing.sm, color: Colors.onSurface },
  calculateButton: { height: 56, borderRadius: Roundness.full, alignItems: 'center', justifyContent: 'center', marginTop: Spacing.sm },
  calculateButtonText: { color: Colors.onPrimary },
  legalBasisText: { color: Colors.onSurfaceVariant, textAlign: 'center', marginTop: Spacing.md, opacity: 0.7, fontStyle: 'italic' },
  resultCard: { backgroundColor: Colors.surfaceContainerLowest, borderRadius: Roundness.xl, padding: Spacing.xl, shadowColor: Colors.onSurface, shadowOffset: { width: 0, height: 24 }, shadowOpacity: 0.06, shadowRadius: 24, elevation: 12, overflow: 'hidden' },
  resultAccent: { position: 'absolute', top: 0, left: 0, right: 0, height: 6 },
  resultLabel: { color: Colors.onSurfaceVariant, marginBottom: Spacing.sm },
  resultValueWrapper: { flexDirection: 'row', alignItems: 'baseline' },
  resultCurrency: { color: Colors.primary, marginRight: Spacing.sm },
  resultValue: { color: Colors.primary, flex: 1 },
  infoBox: { marginTop: Spacing.lg, flexDirection: 'row', backgroundColor: Colors.surface, padding: Spacing.md, borderRadius: Roundness.md, borderWidth: 1, borderColor: Colors.outlineVariant + '26' },
  infoIcon: { marginTop: 2, marginRight: Spacing.sm },
  infoText: { flex: 1, color: Colors.onSurfaceVariant, lineHeight: 18 },
  // PBB Specific
  progressContainer: { marginBottom: Spacing.xl },
  progressBarTrack: { height: 8, backgroundColor: Colors.surfaceContainerHighest, borderRadius: 4, marginBottom: 8 },
  progressBarFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: 4 },
  progressText: { color: Colors.onSurfaceVariant, textAlign: 'right' },
  stepTitle: { color: Colors.primary, marginBottom: Spacing.lg, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  inputHalf: { flex: 1, backgroundColor: Colors.surfaceContainerHigh, borderRadius: Roundness.md, height: 50, paddingHorizontal: 15, color: Colors.onSurface },
  inputSmall: { width: 60, backgroundColor: Colors.surfaceContainerHigh, borderRadius: Roundness.md, height: 50, paddingHorizontal: 10, color: Colors.onSurface, marginLeft: 10 },
  orText: { marginHorizontal: 10, color: Colors.onSurfaceVariant, fontStyle: 'italic' },
  nextButton: { backgroundColor: Colors.primary, paddingVertical: 15, borderRadius: Roundness.full, alignItems: 'center', marginTop: Spacing.xl },
  nextButtonText: { color: Colors.onPrimary, fontFamily: 'PlusJakartaSans_700Bold' },
  prevButton: { paddingVertical: 15, paddingHorizontal: 20, borderRadius: Roundness.full, alignItems: 'center', marginRight: 10 },
  prevButtonText: { color: Colors.primary, fontFamily: 'PlusJakartaSans_600SemiBold' },
  dataRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15, paddingTop: 15, borderTopWidth: 1, borderTopColor: Colors.outlineVariant + '40' },
});
