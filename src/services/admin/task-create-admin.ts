import api from "../api";

export interface TaskAdminData {
  id?: number;
  title: string;
  description?: string;
  priority: 1 | 2 | 3;
  dueDate: string;
  status?: "PENDING" | "COMPLETED";
  userId?: string; // 👈 o admin pode criar/editar tarefas pra qualquer usuário
}

/**
 * Busca todas as tarefas (qualquer usuário)
 */
export async function fetchTasksAdmin(accessToken: string): Promise<TaskAdminData[]> {
  try {
    const response = await api.get("/admin/tasks/all", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Erro ao buscar tarefas (admin):", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Erro ao buscar tarefas");
  }
}

/**
 * Cria uma nova tarefa (para qualquer usuário)
 */
export async function createTaskAdmin(
  taskData: TaskAdminData,
  token: string
): Promise<TaskAdminData> {
  try {
    const response = await api.post("/admin/tasks", taskData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Erro ao criar tarefa (admin):", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Erro ao criar tarefa");
  }
}

/**
 * Atualiza qualquer tarefa
 */
export async function updateTaskAdmin(
  taskId: string,
  updates: Partial<TaskAdminData & { completedAt?: string }>,
  token: string
): Promise<{ message: string }> {
  try {
    const response = await api.patch(`/admin/tasks/${taskId}`, updates, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Erro ao atualizar tarefa (admin):", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Erro ao atualizar tarefa");
  }
}

/**
 * Exclui qualquer tarefa
 */
export async function deleteTaskAdmin(id: number, token: string): Promise<void> {
  try {
    await api.delete(`/admin/tasks/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (error: any) {
    console.error("Erro ao excluir tarefa (admin):", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Erro ao excluir tarefa");
  }
}
