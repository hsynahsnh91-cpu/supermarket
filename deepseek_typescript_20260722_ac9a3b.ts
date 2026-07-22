// src/screens/admin/AdminLoginScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { authService } from '../../services/auth';
import { colors } from '../../constants/theme';

export const AdminLoginScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminKey, setAdminKey] = useState(''); // مفتاح إضافي للأمان
  const [loading, setLoading] = useState(false);

  // التحقق من الصلاحيات فور تحميل الشاشة
  useEffect(() => {
    checkExistingSession();
  }, []);

  const checkExistingSession = async () => {
    const isAdmin = await authService.checkAdminAccess();
    if (isAdmin) {
      // إذا كان المستخدم مديرًا بالفعل، انتقل مباشرة للوحة التحكم
      navigation.reset({
        index: 0,
        routes: [{ name: 'AdminDashboard' }],
      });
    }
  };

  const handleAdminLogin = async () => {
    // التحقق من المفتاح الإداري الإضافي
    const ADMIN_SECRET_KEY = 'ADMIN_SUPER_SECRET_KEY_2024'; // يجب تخزينه في متغيرات البيئة
    
    if (adminKey !== ADMIN_SECRET_KEY) {
      Alert.alert('خطأ', 'مفتاح المدير غير صحيح');
      return;
    }

    setLoading(true);
    
    try {
      const data = await authService.signIn(email, password);
      
      // التحقق المزدوج من الصلاحيات
      const isAdmin = await authService.checkAdminAccess();
      
      if (!isAdmin) {
        // إذا لم يكن المستخدم مديرًا، نسجل الخروج فورًا
        await authService.signOut();
        Alert.alert(
          'تم الرفض',
          'ليس لديك صلاحية الوصول إلى لوحة الإدارة',
          [
            {
              text: 'حسنًا',
              onPress: () => navigation.goBack(),
            },
          ]
        );
        return;
      }

      // الانتقال إلى لوحة التحكم
      navigation.reset({
        index: 0,
        routes: [{ name: 'AdminDashboard' }],
      });
    } catch (error: any) {
      Alert.alert('خطأ', 'فشل تسجيل الدخول. تحقق من بيانات المدير.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.loginBox}>
        {/* أيقونة القفل */}
        <View style={styles.lockIcon}>
          <Text style={styles.lockEmoji}>🔐</Text>
        </View>
        
        <Text style={styles.title}>لوحة الإدارة</Text>
        <Text style={styles.subtitle}>دخول المديرين فقط</Text>

        {/* حقل المفتاح الإداري السري */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>المفتاح الإداري</Text>
          <TextInput
            style={styles.input}
            placeholder="أدخل المفتاح الإداري السري"
            value={adminKey}
            onChangeText={setAdminKey}
            secureTextEntry
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>البريد الإلكتروني للمدير</Text>
          <TextInput
            style={styles.input}
            placeholder="admin@supermarket.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>كلمة المرور</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <TouchableOpacity
          style={[styles.loginButton, loading && styles.disabledButton]}
          onPress={handleAdminLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.loginButtonText}>دخول المدير</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>العودة للتطبيق</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loginBox: {
    backgroundColor: '#16213e',
    borderRadius: 20,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    borderWidth: 2,
    borderColor: '#0f3460',
  },
  lockIcon: {
    alignItems: 'center',
    marginBottom: 20,
  },
  lockEmoji: {
    fontSize: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e94560',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#a0a0a0',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#e0e0e0',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#0f3460',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: '#ffffff',
    borderWidth: 1,
    borderColor: '#1a1a4e',
  },
  loginButton: {
    backgroundColor: '#e94560',
    borderRadius: 10,
    padding: 18,
    alignItems: 'center',
    marginTop: 20,
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#a0a0a0',
    fontSize: 14,
  },
});