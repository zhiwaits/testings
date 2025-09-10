import { defineStore } from "pinia";

export type Task = {
  id: string;
  title: string;
  status: "assigned" | "ongoing" | "review" | "completed";
  deadline?: string;
  complexity?: "low" | "medium" | "high" | "critical";
  assignee?: string;
  projectId?: string;
  description?: string;
};

export const useTasksStore = defineStore("tasks", {
  state: () => ({
    tasks: [] as Task[],
    loaded: false
  }),
  getters: {
    overdue: (s) => s.tasks.filter(t => t.deadline && new Date(t.deadline) < new Date() && t.status !== "completed"),
    dueToday: (s) => s.tasks.filter(t => {
      if (!t.deadline) return false;
      const d = new Date(t.deadline);
      const n = new Date();
      return d.toDateString() === n.toDateString();
    }),
  },
  actions: {
    loadMock() {
      if (this.loaded) return;
      this.tasks = [
        { id: "1", title: "Review project proposal", status: "assigned", deadline: "2025-09-12", complexity: "medium" },
        { id: "2", title: "Update user documentation", status: "ongoing", deadline: "2025-09-12", complexity: "low" },
        { id: "3", title: "Fix authentication bug", status: "review", deadline: "2025-09-12", complexity: "high" },
        { id: "4", title: "Complete quarterly report", status: "ongoing", deadline: "2025-09-01", complexity: "medium" },
        { id: "5", title: "Refactor dashboard widgets", status: "assigned", deadline: "2025-09-05", complexity: "high" }
      ];
      this.loaded = true;
    }
  }
});