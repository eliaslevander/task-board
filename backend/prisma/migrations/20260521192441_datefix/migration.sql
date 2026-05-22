/*
  Warnings:

  - You are about to drop the column `date` on the `Task` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Task" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "content" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "order" INTEGER NOT NULL,
    "taskCompleted" BOOLEAN NOT NULL DEFAULT false
);
INSERT INTO "new_Task" ("content", "id", "order", "taskCompleted", "title") SELECT "content", "id", "order", "taskCompleted", "title" FROM "Task";
DROP TABLE "Task";
ALTER TABLE "new_Task" RENAME TO "Task";
CREATE UNIQUE INDEX "Task_title_key" ON "Task"("title");
CREATE UNIQUE INDEX "Task_order_key" ON "Task"("order");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
