import { Button } from "antd";
import { GET } from "@/api/fetcher";
import useSWR from "swr";
import { getFetchTestData } from "./api/index";
import type { TestResponse } from "./api/index";
import { useEffect } from "react";

function useTestData() {
  return;
}

function TestPage() {
  const { data, error, isLoading, isValidating } = useSWR<TestResponse>(
    "/api/user",
    GET
  );

  useEffect(() => {
    console.log(data);
  }, [data]);

  function onClick() {
    console.log("object");
    // getFetchTestData()
    //   .then((res) => {
    //     console.log(res);
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //   });
  }

  return (
    <div>
      {isLoading}
      <pre>{JSON.stringify(data)}</pre>
      -----------
      <pre>{JSON.stringify(error)}</pre>
      ---
      <Button onClick={onClick}>请求</Button>
    </div>
  );
}

export default TestPage;
