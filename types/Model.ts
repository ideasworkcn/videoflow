export interface VmsUser {
  id: string;
  email: string;
  password?: string;
  name: string;
  zcsj: Date;
  status: 'active' | 'inactive';
  roles: string;
  ai_count: number;
  copy_count: number;
  script_count: number;
  topic_count: number;
  voice_count: number;
  subtitle_count: number;
  ai_count_limit: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface VmsTopic {
  id: string;
  cjsj?: Date;
  copy_finished_num?: number;
  copy_num?: number;
  custom?: string;
  is_finished?: boolean;
  name?: string;
  outline?: string;
  pxh?: number;
  status?: string;
  target?: string;
  user_id?: string;
  advantage?: string;
  title?: string;
  description?: string;
  created_at?: Date;
  copies?: VmsCopy[];
}

export interface VmsCopy {
  id: string;
  cjsj?: Date;
  content?: string;
  finished_script_num?: number;
  intro?: string;
  pxh?: number;
  script_num?: number;
  status?: string;
  task_pxh?: number;
  title?: string;
  topic_id?: string;
  topic_name?: string;
  user_id?: string;
  rich_content?: string;
  copykeywords?: string;
  ppt_content?: string;
  topic?: VmsTopic;
}

export interface VmsScript {
  id: string;
  bz?: string;
  caption?: string;
  cch?: string;
  content?: string;
  copy_id?: string;
  copy_name?: string;
  finished?: boolean;
  location?: string;
  plot?: string;
  psh?: number;
  pxh?: number;
  scene?: number;
  shot?: number;
  shot_angle?: string;
  shot_move?: string;
  shot_size?: string;
  user_id?: string;
}

export interface AiScript {
  copy_id?: string;
  caption?: string;
  content?: string;
  location?: string;
  plot?: string;
  shot_angle?: string;
  shot_move?: string;
  shot_size?: string;
}


export interface VmsMusic {
  id: string;
  audio_url?: string;
  author?: string;
  duration?: string;
  image_large_url?: string;
  image_url?: string;
  mood_style?: string;
  music_size?: string;
  music_status?: string;
  music_type?: string;
  remark?: string;
  score?: number;
  storage_location?: string;
  tags?: string;
  theme?: string;
  title?: string;
  video_url?: string;
  create_time?: Date;
  update_time?: Date;
}


export interface VmsAsr {
  id: string;
  filekey?: string;
  status?: string;
  create_time?: Date;
  subtitle_text?: string;
  task_id?: bigint;
  userid?: string;
}


export interface VmsCourse {
  id: string;
  title: string;
  description?: string;
  content_description?: string;
  cover_image?: string;
  access_token: string;
  access_password?: string;
  is_free: boolean;          // 修改：从 is_public 改为 is_free
  // published: boolean;
  max_participants?: number;
  start_time?: Date;
  end_time?: Date;
  view_count: number;
  participant_count: number;
  status: string;
  user_id: string;
  created_at: Date;
  updated_at: Date;
  sections?: VmsCourseSection[];  // 新增：课程章节数组
  user?: VmsUser;
}

export interface VmsCourseSection {
  id: string;
  course_id: string;
  title: string;
  content?: string;
  content_md?: string;          // 新增：支持 Markdown 内容
  order: number;
  source_copy_id?: string;
  published: boolean;
  is_free: boolean;          // 新增：控制章节是否免费
  created_at: Date;
  updated_at: Date;
}

export interface VmsCourseParticipant {
  id: string;
  course_id: string;
  name: string;
  phone?: string;
  email?: string;
  student_id?: string;
  employee_id?: string;
  organization?: string;
  department?: string;
  position?: string;
  ip_address?: string;
  user_agent?: string;
  referrer?: string;
  session_id?: string;
  progress: number;
  last_accessed?: Date;
  status: string;
  created_at: Date;
  updated_at: Date;
}

export interface VmsCourseAccess {
  id: string;
  course_id: string;
  participant_id?: string;
  ip_address?: string;
  user_agent?: string;
  referrer?: string;
  session_id?: string;
  duration?: number;
  pages_viewed: number;
  accessed_at: Date;
}
