import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase environment variables:', { supabaseUrl, supabaseAnonKey })
  throw new Error('Missing Supabase environment variables. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Netlify.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'user' | 'admin'
          subscription_tier: 'free' | 'basic' | 'premium' | 'vip'
          subscription_status: 'active' | 'inactive' | 'cancelled'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'user' | 'admin'
          subscription_tier?: 'free' | 'basic' | 'premium' | 'vip'
          subscription_status?: 'active' | 'inactive' | 'cancelled'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'user' | 'admin'
          subscription_tier?: 'free' | 'basic' | 'premium' | 'vip'
          subscription_status?: 'active' | 'inactive' | 'cancelled'
          created_at?: string
          updated_at?: string
        }
      }
      blog_posts: {
        Row: {
          id: string
          title: string
          slug: string
          content: string
          excerpt: string
          featured_image: string | null
          author_id: string
          category: string
          tags: string[]
          published: boolean
          created_at: string
          updated_at: string
        }
      }
      trading_signals: {
        Row: {
          id: string
          asset: string
          type: 'forex' | 'crypto'
          action: 'buy' | 'sell'
          entry_price: number
          take_profit: number
          stop_loss: number
          status: 'active' | 'completed' | 'cancelled'
          result: 'profit' | 'loss' | 'pending'
          created_at: string
          updated_at: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan: 'basic' | 'premium' | 'vip'
          status: 'active' | 'inactive' | 'cancelled'
          start_date: string
          end_date: string | null
          amount: number
          created_at: string
        }
      }
    }
  }
}
