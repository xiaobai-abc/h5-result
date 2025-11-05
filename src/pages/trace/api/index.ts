import { GET } from "@/api/fetcher";

export interface TestResponse {
  name: string;
}

export function getFetchTestData() {
  return GET<TestResponse>("/");
}
