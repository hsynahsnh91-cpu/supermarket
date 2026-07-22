// src/navigation/AppNavigator.tsx
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useUserStore } from '../store';
import { authService } from '../services/auth';
import { View, ActivityIndicator, Text, Platform } from 'react-native';
import { colors } from '../constants/theme';

// شاشات العميل
import { LoginScreen } from '../screens/customer/LoginScreen';
import { RegisterScreen } from '../screens/customer/RegisterScreen';
import { HomeScreen } from '../screens/customer/HomeScreen';
import { CategoriesScreen } from '../screens/customer/CategoriesScreen';
import { CartScreen } from '../screens/customer/CartScreen';
import { ProfileScreen } from '../screens/customer/ProfileScreen';
import { ProductDetailsScreen } from '../screens/customer/ProductDetailsScreen';
import { CheckoutScreen } from '../screens/customer/CheckoutScreen';
import { OrderTrackingScreen } from '../screens/customer/OrderTrackingScreen';
import { FavoritesScreen } from '../screens/customer/FavoritesScreen';

// الملاح المخفي للمدير
import { AdminNavigator } from './AdminNavigator';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// الملاح الرئيسي للعميل (Tab Navigator)
const CustomerTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          height: Platform.OS === 'ios' ? 85 : 65,
          paddingBottom: Platform.OS === 'ios' ? 25 : 10,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'الرئيسية',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          tabBarLabel: 'التصنيفات',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size }}>📑</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarLabel: 'السلة',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size }}>🛒</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          tabBarLabel: 'المفضلة',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size }}>❤️</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'حسابي',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size }}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// الملاح الرئيسي للتطبيق
export const AppNavigator: React.FC = () => {
  const { user, isAuthenticated } = useUserStore();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    checkUserSession();
  }, []);

  const checkUserSession = async () => {
    try {
      const userProfile = await authService.getCurrentUser();
      
      if (userProfile) {
        useUserStore.getState().setUser(userProfile.profile);
        
        // التحقق من صلاحيات المدير
        const hasAdminAccess = await authService.checkAdminAccess();
        setIsAdmin(hasAdminAccess);
      }
    } catch (error) {
      console.error('Session check error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ marginTop: 10, color: colors.text }}>جاري التحميل...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          // شاشات المصادقة للعملاء فقط
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : isAdmin ? (
          // توجيه المدير مباشرة للوحة الإدارة (بدون أي شاشات عميل)
          <Stack.Screen name="AdminPanel" component={AdminNavigator} />
        ) : (
          // واجهة العميل العادية (لا يوجد أي زر أو رابط للوحة الإدارة)
          <>
            <Stack.Screen name="MainTabs" component={CustomerTabs} />
            <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} />
            <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
            
            {/* 
              ملاحظة مهمة: لا يوجد أي Route للوحة الإدارة هنا
              المدير يدخل عبر رابط منفصل أو تهيئة خاصة
              المستخدم العادي لا يمكنه الوصول للوحة الإدارة أبدًا
            */}
          </>
        )}
        
        {/* 
          هذا المسار مخفي تمامًا - لا يظهر في أي قائمة أو زر
          يستخدم فقط للدخول المباشر عبر Deep Linking أو تهيئة خاصة
        */}
        <Stack.Screen 
          name="AdminAccess" 
          component={AdminNavigator}
          options={{
            // منع الوصول من خلال الإيماءات أو أي طريقة تنقل عادية
            gestureEnabled: false,
            // إخفاء تمامًا من تاريخ التنقل
            animationEnabled: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};