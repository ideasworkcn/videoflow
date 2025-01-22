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
    "ppt_content" TEXT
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
    "last_password_change_request" DATETIME
);

-- CreateIndex
CREATE INDEX "vms_copy_topic_id_user_id_idx" ON "vms_copy"("topic_id", "user_id");

-- CreateIndex
CREATE INDEX "vms_script_user_id_copy_id_idx" ON "vms_script"("user_id", "copy_id");

-- CreateIndex
CREATE INDEX "vms_topic_user_id_idx" ON "vms_topic"("user_id");

-- CreateIndex
CREATE INDEX "vms_user_email_name_idx" ON "vms_user"("email", "name");
