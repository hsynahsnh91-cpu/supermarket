// src/services/auth.ts
import { supabase } from './supabase';
import { User, UserRole } from '../types';

export const authService = {
  // تسجيل مستخدم جديد
  signUp: async (email: string, password: string, name: string, phone: string) => {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) throw authError;

    // إنشاء ملف المستخدم في جدول profiles
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: authData.user!.id,
        name,
        phone,
        role: 'customer', // افتراضي: عميل عادي
      });

    if (profileError) throw profileError;
    return authData;
  },

  // تسجيل الدخول
  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  },

  // تسجيل الدخول كضيف
  signInAsGuest: async () => {
    const guestEmail = `guest_${Date.now()}@guest.com`;
    const guestPassword = `Guest_${Date.now()}`;

    const { data, error } = await supabase.auth.signUp({
      email: guestEmail,
      password: guestPassword,
    });

    if (error) throw error;

    await supabase.from('profiles').insert({
      id: data.user!.id,
      name: 'Guest User',
      role: 'guest',
    });

    return data;
  },

  // التحقق من صلاحيات المدير
  checkAdminAccess: async (): Promise<boolean> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    // السماح فقط للمديرين (admin) أو المدراء الفرعيين (manager)
    return profile?.role === 'admin' || profile?.role === 'manager';
  },

  // تسجيل الخروج
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  // الحصول على المستخدم الحالي مع الصلاحيات
  getCurrentUser: async (): Promise<User | null> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    return {
      ...user,
      profile,
    };
  },
};