"use server";
import { serverApi, attempt, safeId } from "@/lib/serverApi";

export async function getMisc(type) {
  return attempt(() => serverApi(`/misc?type=${encodeURIComponent(type)}`));
}

export async function addMisc(items) {
  return attempt(async () => {
    const single = items.length === 1;
    await serverApi(single ? "/misc" : "/bulk-add-misc", {
      method: "POST",
      body: single ? items[0] : items,
    });
  });
}

export async function uploadMiscExcel(formData) {
  return attempt(() =>
    serverApi("/bulk-add-misc-excel", { method: "POST", body: formData }),
  );
}

export async function updateMisc(id, item) {
  return attempt(async () => {
    await serverApi(`/misc/${safeId(id)}`, { method: "PUT", body: item });
  });
}

export async function deleteMisc(id) {
  return attempt(async () => {
    await serverApi(`/misc/${safeId(id)}`, { method: "DELETE" });
  });
}
