-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_vms_copy" (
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
INSERT INTO "new_vms_copy" ("cjsj", "content", "copykeywords", "finished_script_num", "id", "intro", "ppt_content", "pxh", "rich_content", "script_num", "status", "task_pxh", "title", "topic_id", "topic_name", "user_id") SELECT "cjsj", "content", "copykeywords", "finished_script_num", "id", "intro", "ppt_content", "pxh", "rich_content", "script_num", "status", "task_pxh", "title", "topic_id", "topic_name", "user_id" FROM "vms_copy";
DROP TABLE "vms_copy";
ALTER TABLE "new_vms_copy" RENAME TO "vms_copy";
CREATE INDEX "vms_copy_topic_id_user_id_idx" ON "vms_copy"("topic_id", "user_id");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
