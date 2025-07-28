-- CreateTable
CREATE TABLE "vms_asr" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "filekey" TEXT,
    "status" TEXT,
    "create_time" DATETIME,
    "subtitle_text" TEXT,
    "task_id" BIGINT,
    "userid" TEXT
);

-- CreateTable
CREATE TABLE "vms_copy" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cjsj" DATETIME,
    "content" TEXT,
    "finished_script_num" INTEGER,
    "intro" TEXT,
    "pxh" INTEGER,
    "script_num" INTEGER,
    "status" TEXT,
    "task_pxh" INTEGER,
    "title" TEXT,
    "topic_id" TEXT,
    "topic_name" TEXT,
    "user_id" TEXT,
    "rich_content" TEXT,
    "copykeywords" TEXT,
    "ppt_content" TEXT,
    CONSTRAINT "vms_copy_topic_id_fkey" FOREIGN KEY ("topic_id") REFERENCES "vms_topic" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "vms_music" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "audio_url" TEXT,
    "author" TEXT,
    "duration" TEXT,
    "image_large_url" TEXT,
    "image_url" TEXT,
    "mood_style" TEXT,
    "music_size" TEXT,
    "music_status" TEXT,
    "music_type" TEXT,
    "remark" TEXT,
    "score" REAL,
    "storage_location" TEXT,
    "tags" TEXT,
    "theme" TEXT,
    "title" TEXT,
    "video_url" TEXT,
    "create_time" DATETIME,
    "update_time" DATETIME
);

-- CreateTable
CREATE TABLE "vms_orders" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "attach" TEXT,
    "bz" TEXT,
    "czsj" DATETIME,
    "info" TEXT,
    "money" REAL,
    "openid" TEXT,
    "pay_channel" TEXT,
    "payno" TEXT,
    "phone" TEXT,
    "shipping_status" TEXT,
    "shorderno" TEXT,
    "status" TEXT,
    "type" TEXT,
    "userid" TEXT,
    "username" TEXT,
    "ygosorderid" TEXT
);

-- CreateTable
CREATE TABLE "vms_product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "buy_num" INTEGER,
    "czsj" DATETIME,
    "info" TEXT,
    "is_published" BOOLEAN,
    "name" TEXT,
    "price" REAL,
    "stock_num" INTEGER
);

-- CreateTable
CREATE TABLE "vms_script" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "bz" TEXT,
    "caption" TEXT,
    "cch" TEXT,
    "content" TEXT,
    "copy_id" TEXT,
    "copy_name" TEXT,
    "finished" BOOLEAN,
    "location" TEXT,
    "plot" TEXT,
    "psh" INTEGER,
    "pxh" INTEGER,
    "scene" INTEGER,
    "shot" INTEGER,
    "shot_angle" TEXT,
    "shot_move" TEXT,
    "shot_size" TEXT,
    "user_id" TEXT
);

-- CreateTable
CREATE TABLE "vms_topic" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cjsj" DATETIME,
    "copy_finished_num" INTEGER,
    "copy_num" INTEGER,
    "custom" TEXT,
    "is_finished" BOOLEAN,
    "name" TEXT,
    "outline" TEXT,
    "pxh" INTEGER,
    "status" TEXT,
    "target" TEXT,
    "user_id" TEXT,
    "advantage" TEXT
);

-- CreateTable
CREATE TABLE "vms_user" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ai_count" INTEGER,
    "code" TEXT,
    "copy_count" INTEGER,
    "email" TEXT,
    "email_code" TEXT,
    "imgurl" TEXT,
    "info" TEXT,
    "name" TEXT,
    "openid" TEXT,
    "password" TEXT,
    "phone" TEXT,
    "roles" TEXT,
    "script_count" INTEGER,
    "status" TEXT,
    "topic_count" INTEGER,
    "voice_count" INTEGER,
    "zcsj" DATETIME,
    "ai_count_limit" INTEGER,
    "copy_count_limit" INTEGER,
    "script_count_limit" INTEGER,
    "topic_count_limit" INTEGER,
    "vip_end_time" DATETIME,
    "vip_type" TEXT,
    "voice_count_limit" INTEGER,
    "subtitle_count" INTEGER,
    "subtitle_count_limit" INTEGER,
    "voicecode" INTEGER,
    "last_password_change_request" DATETIME,
    "monthly_reset_date" DATETIME,
    "plan_end_date" DATETIME,
    "plan_start_date" DATETIME,
    "plan_type" TEXT DEFAULT 'free',
    "storage_limit" INTEGER DEFAULT 100,
    "storage_used" INTEGER DEFAULT 0
);

-- CreateTable
CREATE TABLE "vms_course_participant" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "course_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "email" TEXT,
    "student_id" TEXT,
    "employee_id" TEXT,
    "organization" TEXT,
    "department" TEXT,
    "position" TEXT,
    "access_ip" TEXT,
    "access_source" TEXT,
    "user_agent" TEXT,
    "session_id" TEXT,
    "progress" REAL NOT NULL DEFAULT 0,
    "last_access_at" DATETIME,
    "total_duration" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'active',
    "is_registered" BOOLEAN NOT NULL DEFAULT false,
    "joined_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "vms_course_participant_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "vms_course" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "vms_course" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "content_description" TEXT,
    "cover_image" TEXT,
    "access_token" TEXT NOT NULL,
    "access_password" TEXT,
    "is_free" BOOLEAN NOT NULL DEFAULT true,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "max_participants" INTEGER,
    "start_time" DATETIME,
    "end_time" DATETIME,
    "view_count" INTEGER NOT NULL DEFAULT 0,
    "participant_count" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "user_id" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "vms_course_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "vms_user" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "vms_course_section" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "course_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT,
    "content_md" TEXT,
    "order" INTEGER NOT NULL,
    "source_copy_id" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "is_free" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "vms_course_section_source_copy_id_fkey" FOREIGN KEY ("source_copy_id") REFERENCES "vms_copy" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "vms_course_section_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "vms_course" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "vms_course_access" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "course_id" TEXT NOT NULL,
    "participant_id" TEXT,
    "ip_address" TEXT,
    "user_agent" TEXT,
    "referrer" TEXT,
    "session_id" TEXT,
    "duration" INTEGER,
    "pages_viewed" INTEGER NOT NULL DEFAULT 1,
    "accessed_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "vms_course_access_participant_id_fkey" FOREIGN KEY ("participant_id") REFERENCES "vms_course_participant" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "vms_course_access_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "vms_course" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "vms_copy_topic_id_user_id_idx" ON "vms_copy"("topic_id", "user_id");

-- CreateIndex
CREATE INDEX "vms_script_user_id_copy_id_idx" ON "vms_script"("user_id", "copy_id");

-- CreateIndex
CREATE INDEX "vms_topic_user_id_idx" ON "vms_topic"("user_id");

-- CreateIndex
CREATE INDEX "vms_user_email_name_idx" ON "vms_user"("email", "name");

-- CreateIndex
CREATE INDEX "vms_course_participant_course_id_idx" ON "vms_course_participant"("course_id");

-- CreateIndex
CREATE INDEX "vms_course_participant_phone_idx" ON "vms_course_participant"("phone");

-- CreateIndex
CREATE INDEX "vms_course_participant_email_idx" ON "vms_course_participant"("email");

-- CreateIndex
CREATE INDEX "vms_course_participant_student_id_idx" ON "vms_course_participant"("student_id");

-- CreateIndex
CREATE INDEX "vms_course_participant_employee_id_idx" ON "vms_course_participant"("employee_id");

-- CreateIndex
CREATE UNIQUE INDEX "vms_course_participant_course_id_phone_key" ON "vms_course_participant"("course_id", "phone");

-- CreateIndex
CREATE UNIQUE INDEX "vms_course_participant_course_id_email_key" ON "vms_course_participant"("course_id", "email");

-- CreateIndex
CREATE UNIQUE INDEX "vms_course_access_token_key" ON "vms_course"("access_token");

-- CreateIndex
CREATE INDEX "vms_course_user_id_idx" ON "vms_course"("user_id");

-- CreateIndex
CREATE INDEX "vms_course_access_token_idx" ON "vms_course"("access_token");

-- CreateIndex
CREATE INDEX "vms_course_status_idx" ON "vms_course"("status");

-- CreateIndex
CREATE INDEX "vms_course_published_idx" ON "vms_course"("published");

-- CreateIndex
CREATE INDEX "vms_course_is_free_idx" ON "vms_course"("is_free");

-- CreateIndex
CREATE INDEX "vms_course_section_course_id_idx" ON "vms_course_section"("course_id");

-- CreateIndex
CREATE INDEX "vms_course_section_source_copy_id_idx" ON "vms_course_section"("source_copy_id");

-- CreateIndex
CREATE INDEX "vms_course_section_order_idx" ON "vms_course_section"("order");

-- CreateIndex
CREATE INDEX "vms_course_section_published_idx" ON "vms_course_section"("published");

-- CreateIndex
CREATE INDEX "vms_course_section_is_free_idx" ON "vms_course_section"("is_free");

-- CreateIndex
CREATE INDEX "vms_course_access_course_id_idx" ON "vms_course_access"("course_id");

-- CreateIndex
CREATE INDEX "vms_course_access_participant_id_idx" ON "vms_course_access"("participant_id");

-- CreateIndex
CREATE INDEX "vms_course_access_session_id_idx" ON "vms_course_access"("session_id");

-- CreateIndex
CREATE INDEX "vms_course_access_accessed_at_idx" ON "vms_course_access"("accessed_at");
