import { Router } from "express";
import Task from "../models/Task.js";
import { requireVisitor } from "../middleware/visitor.js";

const router = Router();
router.use(requireVisitor);

const DAY = 24 * 60 * 60 * 1000;
const TZ = "Asia/Kolkata";
const round1 = (n) => (n == null ? null : Math.round(n * 10) / 10);

router.get("/", async (req, res) => {
  const owner = req.visitorId;
  const since = new Date(Date.now() - 7 * DAY);
  const isDone = { $eq: ["$status", "done"] };
  const dayOf = (field) => ({
    $dateToString: { format: "%Y-%m-%d", date: field, timezone: TZ },
  });

  const [result] = await Task.aggregate([
    { $match: { owner } },
    {
      $addFields: {
        category: { $ifNull: ["$category", "Other"] },
        // finish time: old done tasks have no completedAt, so use updatedAt
        doneAt: {
          $cond: [isDone, { $ifNull: ["$completedAt", "$updatedAt"] }, null],
        },
        plannedDays: {
          $cond: [
            { $eq: [{ $type: "$deadline" }, "date"] },
            { $divide: [{ $subtract: ["$deadline", "$createdAt"] }, DAY] },
            null,
          ],
        },
      },
    },
    {
      $addFields: {
        actualDays: {
          $cond: [
            { $ne: ["$doneAt", null] },
            { $divide: [{ $subtract: ["$doneAt", "$createdAt"] }, DAY] },
            null,
          ],
        },
      },
    },
    {
      $facet: {
        summary: [
          {
            $group: {
              _id: null,
              total: { $sum: 1 },
              completed: { $sum: { $cond: [isDone, 1, 0] } },
              overdue: {
                $sum: {
                  $cond: [
                    {
                      $and: [
                        { $not: [isDone] },
                        { $eq: [{ $type: "$deadline" }, "date"] },
                        { $lt: ["$deadline", "$$NOW"] },
                      ],
                    },
                    1,
                    0,
                  ],
                },
              },
            },
          },
        ],
        byPriority: [{ $group: { _id: "$priority", count: { $sum: 1 } } }],
        byCategory: [
          {
            $group: {
              _id: "$category",
              total: { $sum: 1 },
              completed: { $sum: { $cond: [isDone, 1, 0] } },
              avgPlannedDays: { $avg: "$plannedDays" },
              avgActualDays: { $avg: "$actualDays" },
            },
          },
          { $sort: { total: -1 } },
        ],
        created: [
          { $match: { createdAt: { $gte: since } } },
          { $group: { _id: dayOf("$createdAt"), count: { $sum: 1 } } },
        ],
        finished: [
          { $match: { doneAt: { $gte: since } } },
          { $group: { _id: dayOf("$doneAt"), count: { $sum: 1 } } },
        ],
      },
    },
  ]);

  const summary = result.summary[0] || { total: 0, completed: 0, overdue: 0 };
  const createdMap = Object.fromEntries(result.created.map((d) => [d._id, d.count]));
  const finishedMap = Object.fromEntries(result.finished.map((d) => [d._id, d.count]));

  const activity = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date(Date.now() - i * DAY).toLocaleDateString("en-CA", {
      timeZone: TZ,
    });
    activity.push({
      date,
      created: createdMap[date] || 0,
      completed: finishedMap[date] || 0,
    });
  }

  res.json({
    total: summary.total,
    completed: summary.completed,
    overdue: summary.overdue,
    completionRate: summary.total
      ? Math.round((summary.completed / summary.total) * 100)
      : 0,
    byPriority: result.byPriority.map((p) => ({ priority: p._id, count: p.count })),
    byCategory: result.byCategory.map((c) => ({
      category: c._id,
      total: c.total,
      completed: c.completed,
      avgPlannedDays: round1(c.avgPlannedDays),
      avgActualDays: round1(c.avgActualDays),
    })),
    activity,
  });
});

export default router;