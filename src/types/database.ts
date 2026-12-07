export type Presence = 'online' | 'offline' | 'away'
export type CallStatus = 'ringing' | 'accepted' | 'rejected' | 'missed' | 'cancelled' | 'ended' | 'failed'
export type MediaType = 'audio' | 'video'
export type ContactRequestStatus = 'pending' | 'accepted' | 'rejected' | 'cancelled'
export type NotificationType = 'missed_call' | 'contact_request' | 'contact_accepted' | 'system'
export type ReportStatus = 'pending' | 'reviewed' | 'dismissed' | 'actioned'
export type UserRole = 'user' | 'admin'
export type AllowCallsFrom = 'everyone' | 'contacts' | 'nobody'

export interface Profile {
  id: string
  display_name: string
  username: string | null
  bukoline_id: string | null
  avatar_url: string | null
  status: string | null
  presence: Presence
  role: UserRole
  is_suspended: boolean
  created_at: string
  updated_at: string
}

export interface UserSettings {
  id: string
  user_id: string
  show_online_status: boolean
  allow_calls_from: AllowCallsFrom
  created_at: string
  updated_at: string
}

export interface Contact {
  id: string
  user_id: string
  contact_id: string
  created_at: string
}

export interface ContactRequest {
  id: string
  sender_id: string
  receiver_id: string
  status: ContactRequestStatus
  created_at: string
  updated_at: string
}

export interface BlockedUser {
  id: string
  blocker_id: string
  blocked_id: string
  created_at: string
}

export interface Call {
  id: string
  caller_id: string | null
  receiver_id: string | null
  media_type: MediaType
  status: CallStatus
  started_at: string | null
  ended_at: string | null
  duration_seconds: number | null
  created_at: string
  updated_at: string
}

export interface CallParticipant {
  id: string
  call_id: string
  user_id: string
  joined_at: string | null
  left_at: string | null
}

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  body: string | null
  read: boolean
  metadata: Record<string, unknown>
  created_at: string
}

export interface Report {
  id: string
  reporter_id: string | null
  reported_id: string | null
  reason: string
  details: string | null
  status: ReportStatus
  created_at: string
}
