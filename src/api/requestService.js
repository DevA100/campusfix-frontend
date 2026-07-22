/**
 * Service request API calls: submission, listing with filters and
 * pagination, status updates, and assignment.
 */

import axiosClient from "./axiosClient";

export async function fetchCategories() {
  const response = await axiosClient.get("/categories");
  return response.data;
}

export async function submitServiceRequest(formValues, evidenceFile) {
  const formData = new FormData();
  formData.append("title", formValues.title);
  formData.append("description", formValues.description);
  formData.append("location", formValues.location);
  formData.append("category_id", formValues.categoryId);
  formData.append("priority", formValues.priority);
  if (evidenceFile) {
    formData.append("evidence", evidenceFile);
  }

  const response = await axiosClient.post("/requests", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}

export async function fetchRequests({ statusFilter, categoryId, search, page = 1, pageSize = 10 }) {
  const response = await axiosClient.get("/requests", {
    params: {
      status_filter: statusFilter || undefined,
      category_id: categoryId || undefined,
      search: search || undefined,
      page,
      page_size: pageSize,
    },
  });
  return response.data;
}

export async function fetchRequestDetail(requestId) {
  const response = await axiosClient.get(`/requests/${requestId}`);
  return response.data;
}

export async function fetchRequestLogs(requestId) {
  const response = await axiosClient.get(`/requests/${requestId}/logs`);
  return response.data;
}

export async function updateRequestStatus(requestId, newStatus, comment) {
  const response = await axiosClient.patch(`/requests/${requestId}/status`, {
    new_status: newStatus,
    comment,
  });
  return response.data;
}

export async function assignRequest(serviceRequestId, officerId, notes) {
  const response = await axiosClient.post("/assignments", {
    service_request_id: serviceRequestId,
    officer_id: officerId,
    notes,
  });
  return response.data;
}

export async function fetchUsers() {
  const response = await axiosClient.get("/users");
  return response.data;
}

export async function fetchSummaryReport() {
  const response = await axiosClient.get("/reports/summary");
  return response.data;
}
