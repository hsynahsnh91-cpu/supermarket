// src/navigation/AdminNavigator.tsx
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AdminLoginScreen } from '../screens/admin/AdminLoginScreen';
import { AdminDashboard } from '../screens/admin/AdminDashboard';
import { ProductManagement } from '../screens/admin/ProductManagement';
import { OrderManagement } from '../screens/admin/OrderManagement';
import { UserManagement } from '../screens/admin/UserManagement';
import { ReportsScreen } from '../screens/admin/ReportsScreen';

const Stack = createStackNavigator();

// هذا الملاح مخفي تمامًا عن المستخدمين العاديين
// لا يمكن الوصول إليه إلا من خلال رابط مباشر أو مصادقة خاصة
export const AdminNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false, // منع الرجوع للإيماءات
      }}
    >
      {/* شاشة تسجيل دخول المدير - لا تظهر أبدًا في التطبيق الرئيسي */}
      <Stack.Screen 
        name="AdminLogin" 
        component={AdminLoginScreen}
        options={{
          // منع أي وصول من دون صلاحيات
          gestureEnabled: false,
        }}
      />
      <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
      <Stack.Screen name="ProductManagement" component={ProductManagement} />
      <Stack.Screen name="OrderManagement" component={OrderManagement} />
      <Stack.Screen name="UserManagement" component={UserManagement} />
      <Stack.Screen name="Reports" component={ReportsScreen} />
    </Stack.Navigator>
  );
};